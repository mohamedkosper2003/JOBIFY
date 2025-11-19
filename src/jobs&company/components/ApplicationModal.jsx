import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const ApplicationModal = ({
  isOpen,
  onClose,
  jobTitle,
  company,
  location,
  jobType,
  jobId,
  jobLogo,
}) => {
  const [cv, setCv] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logo, setLogo] = useState(""); // رابط صورة
  const [previewAvatar, setPreviewAvatar] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentJob: "",
    linkedinUrl: "",
    portfolioUrl: "",
    additionalInfo: "",
    logo,
  });

  // 🔹 غلق الـ Scroll لما الفورم مفتوح
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => (document.body.style.overflow = "unset");
  }, [isOpen]);

  // 🔹 تحديث الحقول النصية فقط
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 تحميل ملف الـ CV وتحويله لـ Base64
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setCv(reader.result);
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // 🔹 عند الإرسال
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cv) {
      toast.warning("⚠️ من فضلك اختر ملف السيرة الذاتية أولاً!");
      return;
    }

    try {
      setIsSubmitting(true);

      const userId = localStorage.getItem("userId");
      const userRole = localStorage.getItem("role");

      if (!userId) {
        toast.error("❌ Please login first!");
        setIsSubmitting(false);
        return;
      }

      if (userRole !== "jobseeker") {
        toast.error("❌ Only job seekers can apply for jobs!");
        setIsSubmitting(false);
        return;
      }

      // 🔹 تحديث عدد المتقدمين للوظيفة
      const jobResponse = await fetch(`http://localhost:5000/jobs/${jobId}`);
      const currentJob = await jobResponse.json();
      const updatedApplied = currentJob.applied + 1;

      const updateResponse = await fetch(
        `http://localhost:5000/jobs/${jobId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ applied: updatedApplied }),
        }
      );

      if (!updateResponse.ok) {
        throw new Error("Failed to update job");
      }

      // 🔹 إضافة الطلب الجديد
      const newApplication = {
        userId: parseInt(userId),
        jobId: jobId,
        companyId: currentJob.companyId,
        status: "pending",
        ...formData,
        logo: logo,
        cv: cv,
        appliedAt: new Date().toISOString(),
      };

      const addApplicationResponse = await fetch(
        "http://localhost:5000/applications",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newApplication),
        }
      );

      if (!addApplicationResponse.ok) {
        throw new Error("Failed to submit application");
      }

      // ✅ نجاح العملية
      toast.success("Application submitted successfully!", {
        position: "top-center",
        autoClose: 2500,
        style: {
          fontSize: "1.2rem",
          padding: "18px",
          width: "100%",
          maxWidth: "500px",
          marginTop: "20%",
          border: "5px solid green",
        },
      });

      // تصفير الحقول بعد الإرسال
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        currentJob: "",
        linkedinUrl: "",
        portfolioUrl: "",
        additionalInfo: "",
      });
      setCv(null);
      setPreview(null);

      setTimeout(() => {
        onClose();
      }, 1000);
    } catch (error) {
      console.error("Error submitting application:", error);
      toast.error("❌ Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result); // النتيجة هنا base64
        setPreviewAvatar(reader.result);
      };
      reader.readAsDataURL(file); // نحول الصورة لـ Base64
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 backdrop-blur-[1px] bg-blue-500/14 z-40"
        onClick={onClose}
      ></div>

      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-lg shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-link font-bold text-2xl z-10 cursor-pointer"
            aria-label="close"
          >
            ×
          </button>

          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              {jobLogo ? (
                <div className="w-12 h-12 rounded flex items-center justify-center flex-shrink-0 overflow-hidden bg-white">
                  <img
                    src={jobLogo}
                    alt={company}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentElement.innerHTML =
                        '<span class="text-teal-600 text-xl font-bold">' +
                        company.charAt(0).toUpperCase() +
                        "</span>";
                    }}
                  />
                </div>
              ) : (
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 text-xl font-bold">
                    {company.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <h2 className="font-semibold text-lg text-gray-900">
                  {jobTitle}
                </h2>
                <p className="text-gray-500 text-sm">
                  {company} • {location} • {jobType}
                </p>
              </div>
            </div>

            <h3 className="font-semibold text-xl mb-2 text-gray-900">
              Submit your application
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              The following is required and will only be shared with {company}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm text-black placeholder-gray-400"
                  required
                />
              </div>

              <label
                htmlFor="logo"
                className="label text-gray-700 font-semibold text-[1rem] mb-1"
              >
                user Avatar
              </label>

              <input
                type="file"
                accept="image/*" // 👈 ده بيخلي المستخدم يختار صور فقط
                onChange={handleLogoChange}
                required
                className="input mb-5 p-2 font-semibold cursor-pointer opacity-80 bg-link focus:bg-bgHome w-[100%]"
                id="logo"
              />

              {/* عرض الصورة قبل الإرسال */}
              {previewAvatar && (
                <div className="mb-4">
                  <p className="mb-2 text-gray-700 font-semibold">
                    Preview Avatar:
                  </p>
                  <img
                    src={previewAvatar}
                    alt="User avatar preview"
                    className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                  />
                </div>
              )}

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm text-black placeholder-gray-400"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Phone number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm text-black placeholder-gray-400"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Current or previous job title
                </label>
                <input
                  type="text"
                  name="currentJob"
                  value={formData.currentJob}
                  onChange={handleChange}
                  placeholder="What's your current or previous job title?"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm text-black placeholder-gray-400"
                />
              </div>

              <div className="mb-6">
                <h4 className="text-gray-700 text-sm font-semibold mb-3">
                  LINKS
                </h4>

                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    name="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                    placeholder="Link to your LinkedIn URL"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm text-black placeholder-gray-400"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Portfolio URL
                  </label>
                  <input
                    type="url"
                    name="portfolioUrl"
                    value={formData.portfolioUrl}
                    onChange={handleChange}
                    placeholder="Link to your portfolio URL"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm text-black placeholder-gray-400"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Additional information
                </label>
                <div className="relative">
                  <textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    placeholder="Add a cover letter or anything else you want to share"
                    rows="4"
                    maxLength="500"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-sm resize-none text-black placeholder-gray-400"
                  ></textarea>

                  <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
                    <div className="flex items-center gap-3">
                      <button type="button" className="hover:text-gray-600">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                        >
                          <path d="M4 2h8v2H4V2zm0 4h8v2H4V6zm0 4h5v2H4v-2z" />
                        </svg>
                      </button>
                    </div>
                    <span>{formData.additionalInfo.length} / 500</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Attach your resume
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 cursor-pointer transition-colors">
                  <input
                    type="file"
                    id="resume"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <img src={preview} className="w-full h-full object-cover" />
                  <label htmlFor="resume" className="cursor-pointer">
                    <div className="flex items-center justify-center gap-2 text-indigo-600">
                      <div className="flex align-center">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          className="me-5"
                        >
                          <path
                            d="M10 14V6M7 9l3-3 3 3M4 16h12"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="font-medium text-sm">
                          Attach Resume/CV
                        </span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer bg-indigo-600 text-white py-3 rounded font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                By sending the request you can confirm that you accept our{" "}
                <a href="#" className="text-indigo-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-indigo-600 hover:underline">
                  Privacy Policy
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ApplicationModal;
