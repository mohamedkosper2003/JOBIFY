import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function Settings() {
  const params = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [preview, setPreview] = useState(null);
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [jobs, setJobs] = useState(0);
  const [website, setWebsite] = useState("");
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");
  const [stats, setStats] = useState([]);
  const [newStatValue, setNewStatValue] = useState("");

  const [loading, setLoading] = useState(true);

  const currentUser = JSON.parse(localStorage.getItem("userId") || "null");

  const statLabels = ["Founded", "Employees", "Location", "Industry"];

  // 🟢 جلب بيانات الشركة عند تحميل الصفحة
  useEffect(() => {
    const fetchCompanyData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/companies/${params.id}`);
        const company = res.data;

        // تعبئة البيانات في الفورم
        setName(company.name || "");
        setLogo(company.logo || "");
        setPreview(company.logo || "");
        setLocation(company.location || "");
        setIndustry(company.industry || "");
        setDescription(company.description || "");
        setCategory(company.category || "");
        setJobs(company.jobs || 0);
        setWebsite(company.website || "");
        setTags(company.tags || []);
        setStats(company.stats || []);

        setLoading(false);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load company data");
        setLoading(false);
      }
    };

    fetchCompanyData();
  }, [params.id]);

  // 🟢 رفع الشعار (Logo)
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result);
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 🟢 إضافة وإزالة إحصائيات الشركة
  const getNextLabel = () => {
    for (let label of statLabels) {
      if (!stats.find((s) => s.label === label)) {
        return label;
      }
    }
    return null;
  };

  const currentLabel = getNextLabel();

  const handleAddStat = () => {
    if (currentLabel && newStatValue.trim()) {
      setStats([...stats, { label: currentLabel, value: newStatValue.trim() }]);
      setNewStatValue("");
    }
  };

  const handleDeleteStat = (labelToDelete) => {
    setStats(stats.filter((s) => s.label !== labelToDelete));
  };

  // 🟢 تحديث بيانات الشركة
  const handleFormCompany = async (e) => {
    e.preventDefault();

    const updatedCompany = {
      userId: currentUser?.id,
      name,
      logo,
      location,
      industry,
      description,
      category,
      jobs,
      website,
      tags,
      stats,
    };

    try {
      const res = await axios.put(`http://localhost:5000/companies/${params.id}`, updatedCompany);
      toast.success("Company data updated successfully ✅");

      localStorage.setItem("companyId", res.data.id);
      localStorage.setItem("hasCompanyProfile", "true");
      navigate(`/dashboard-company/${res.data.id}`);
    } catch (error) {
      console.error(error);
      toast.error("Error updating company data");
    }
  };

  // 🟢 حالة تحميل
  if (loading) {
    return <div className="text-center py-10 text-gray-600 font-semibold">Loading company data...</div>;
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="md:text-2xl font-semibold mb-4 text-link">Settings</h2>
      <p className="text-gray-600 font-semibold md:text-lg">
        Manage preferences, notifications, and account details.
      </p>

      <section>
        <h2 className="text-2xl text-link font-bold text-center my-3">
          Update Company Details
        </h2>

        <div className="flex justify-center align-center">
          <form onSubmit={handleFormCompany}>
            <fieldset className="fieldset border-link rounded-box border-2 p-4 lg:w-[900px] ">
              <legend className="fieldset-legend text-xl text-link">Company Details</legend>

              {/* 🏢 الاسم */}
              <label className="label text-[1rem] mb-1 font-semibold text-link">Company Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              />

              {/* 🖼️ الشعار */}
              <label className="label text-[1rem] mb-1 font-semibold text-link">Company Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                className="input mb-5 p-2 font-semibold cursor-pointer opacity-80 bg-link focus:bg-bgHome w-[100%]"
              />

              {preview && (
                <div className="mb-4">
                  <p className="mb-2 font-semibold text-link">Preview:</p>
                  <img
                    src={preview}
                    alt="Company logo preview"
                    className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                  />
                </div>
              )}

              {/* باقي الحقول */}
              <label className="label text-[1rem] mb-1 font-semibold text-link">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              />

              <label className="label text-[1rem] mb-1 font-semibold text-link">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              />

              <label className="label text-[1rem] mb-1 font-semibold text-link">Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              />

              <label className="label text-[1rem] mb-1 font-semibold text-link">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              />

              <label className="label text-[1rem] mb-1 font-semibold text-link">Website</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              />

              {/* 🏷️ التاجز */}
              <label className="label text-[1rem] font-semibold text-link">Tags</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Enter a tag"
                  className="input text-[1rem] font-semibold"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newTag.trim()) {
                      setTags([...tags, newTag.trim()]);
                      setNewTag("");
                    }
                  }}
                  className="btn bg-link"
                >
                  Add Tag
                </button>
              </div>

              <div className="flex gap-2 mb-5 flex-wrap">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded text-[1rem] bg-toggle color-white flex items-center"
                  >
                    {tag}
                    <button
                      onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                      className="text-[1.1rem] ms-2 cursor-pointer"
                    >
                      x
                    </button>
                  </span>
                ))}
              </div>

              {/* 📊 الإحصائيات */}
              <div className="mb-5">
                <label className="label mb-2 block text-[1rem] font-semibold text-link">
                  Company Stats
                </label>

                {currentLabel ? (
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newStatValue}
                      onChange={(e) => setNewStatValue(e.target.value)}
                      placeholder={`Enter ${currentLabel} value`}
                      className="input flex-1 p-2 border rounded text-[1rem] font-semibold"
                    />
                    <button
                      type="button"
                      onClick={handleAddStat}
                      className="btn bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                      Add {currentLabel}
                    </button>
                  </div>
                ) : (
                  <p className="text-green-600 font-semibold">✅ All stats added</p>
                )}

                {stats.length > 0 && (
                  <ul className="mt-3 bg-toggle text-[1.1rem] p-3 w-[300px] rounded">
                    {stats.map((stat) => (
                      <li
                        key={stat.label}
                        className="flex justify-start items-center border-b py-1"
                      >
                        <span className="font-medium me-2">{stat.label} :</span>
                        <div className="flex items-center gap-2 text-start ">
                          <span>{stat.value}</span>
                          <button
                            type="button"
                            onClick={() => handleDeleteStat(stat.label)}
                            className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                          >
                            ✖
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex justify-center align-center">
                <button
                  type="submit"
                  className="btn lg:w-[60%] mt-4 text-[1rem] py-6 mb-5 border-link hover:bg-link hover:border-white"
                >
                  Save Changes
                </button>
              </div>
            </fieldset>
          </form>
        </div>
      </section>
    </div>
  );
}
