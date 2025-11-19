import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function CompanyForm() {
  const [name, setName] = useState("");
  const [logo, setLogo] = useState(""); // رابط صورة
  const [preview, setPreview] = useState(null);
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [jobs, setJobs] = useState(0);
  const [website, setWebsite] = useState("");
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");



  const statLabels = ["Founded", "Employees", "Location", "Industry"];
  const [stats, setStats] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
  const [newStatValue, setNewStatValue] = useState("");

  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("userId") || "null");
  console.log("userId", currentUser);
  const handleFormCompany = async (e) => {
    e.preventDefault();

    const newCompany = {
      userId: currentUser.id,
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
  const res = await axios.post(
    "http://localhost:5000/companies/",
    newCompany
  );
  toast.success("The company data was sent successfully");
  localStorage.setItem("companyId", res.data.id);
  localStorage.setItem("hasCompanyProfile", "true");
  const userId = localStorage.getItem("userId"); 
  await axios.patch(`http://localhost:5000/users/${userId}`, {
    companyId: res.data.id, // الشركة اللي لسه اتضافت
  });
  navigate(`/dashboard-company/${res.data.id}`);
} catch (error) {
  console.error(error);
  toast.error("Error sending company data");
}
  };

 const handleLogoChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setLogo(reader.result); // النتيجة هنا base64
      setPreview(reader.result);
    };
    reader.readAsDataURL(file); // نحول الصورة لـ Base64
  }
};


  // handle add state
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

  return (
    <section>
      <h2 className="text-2xl text-link font-bold text-center my-3">
        Please enter company details
      </h2>
      <div className="flex justify-center align-center">
        <form onSubmit={handleFormCompany}>
          <fieldset className="fieldset border-link rounded-box  border-2 p-4 lg:w-[900px] ">
            <legend className="fieldset-legend text-xl">Company Details</legend>

            <label
              htmlFor="CompanyName"
              className="label text-[1rem] mb-1 font-semibold"
            >
              Company Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              id="CompanyName"
              placeholder="Enter your Company Name"
            />

            <label htmlFor="logo" className="label text-[1rem] mb-1">
              Company Logo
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
            {preview && (
              <div className="mb-4">
                <p className="mb-2 text-gray-700 font-semibold">Preview:</p>
                <img
                  src={preview}
                  alt="Company logo preview"
                  className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                />
              </div>
            )}

            <label
              htmlFor="Location"
              className="label text-[1rem] mb-1 font-semibold"
            >
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              id="Location"
              placeholder="Enter Location"
            />

            <label
              htmlFor="industry"
              className="label text-[1rem] mb-1 font-semibold"
            >
              Industry
            </label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              required
              className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              id="industry"
              placeholder="Enter Industry"
            />

            <label
              htmlFor="description"
              className="label text-[1rem] mb-1 font-semibold"
            >
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              id="description"
              placeholder="Enter Description"
            />

            <label
              htmlFor="category"
              className="label text-[1rem] mb-1 font-semibold"
            >
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
              id="category"
              placeholder="Enter Category"
            />

            <label
              htmlFor="website"
              className="label text-[1rem] mb-1 font-semibold"
            >
              Company Website
            </label>
            <input
              type="url"
              id="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              required
              placeholder="https://yourcompany.com"
              className="input mb-5 bg-link focus:bg-bgHome w-[100%] font-semibold"
            />

            <label className="label text-[1rem] font-semibold">Tags</label>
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

            <div className="flex gap-2 mb-5 ">
              {tags.map((tag, idx) => (
                <span key={idx} className="px-2 py-1 rounded text-[1rem] bg-toggle color-white ">
                  {tag}{" "}
                  <button
                    onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                    className="text-[1.1rem] ms-2 cursor-pointer"
                  >
                    x
                  </button>
                </span>
              ))}
            </div>

 <div className="mb-5">
      <label className="label mb-2 block text-[1rem] font-semibold">
        Company Stats
      </label>

      {/* إدخال القيمة الجديدة */}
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

      {/* عرض القيم المضافة */}
      {stats.length > 0 && (
        <ul className="mt-3 bg-toggle text-[1.1rem] p-3 w-[300px]  rounded">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex justify-start items-center border-b py-1"
            >
              <span className="font-medium me-2">{stat.label} :</span>
              <div className="flex items-center gap-2 text-start ">
                <span className=" text-start">{stat.value}</span>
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
                className="btn lg:w-[60%]  mt-4 text-[1rem] py-6 mb-5 border-link hover:bg-link hover:border-white"
              >
                Submit
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
