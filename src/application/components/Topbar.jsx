import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function Topbar() {
  const [showForm, setShowForm] = useState(false);
  const [imageCompany, setImageCompany] = useState([]);
  
  // ✅ كل حقل في State منفصل
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [workLocation, setWorkLocation] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [applied, setApplied] = useState(0);
  const [capacity, setCapacity] = useState(5);
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");
  const [logo, setLogo] = useState("");
  const [preview, setPreview] = useState(null);

  // ✅ الحقل الجديد لآخر معاد للتقديم
  const [applyBefore, setApplyBefore] = useState("");

  const navigate = useNavigate();
  const companyId = Number(localStorage.getItem("companyId")) || null;

  const params = useParams();
  useEffect(() => {
    axios.get(`http://localhost:5000/companies/${params.id}`)
      .then((res) => setImageCompany(res.data));
  }, [params.id]);

  // ✅ رفع الصورة وتحويلها لـ Base64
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
  const today = new Date().toISOString().split("T")[0];  // Date post a job

  // ✅ إرسال البيانات
  const handlePostJob = async (e) => {
    e.preventDefault();

    const newJob = {
      companyId,
      title,
      company,
      location,
      employmentType,
      workLocation,
      category,
      level,
      salary,
      description,
      applied,
      capacity,
      tags,
      logo,
      applyBefore,
      postedDate: today, 
    };

    try {
      await axios.post("http://localhost:5000/jobs", newJob);
      toast.success("The job was posted successfully");
      navigate(`/find-jobs`);
    } catch (error) {
      console.error(error);
      toast.error("Error posting job");
    }
  };

  return (
    <>
      {/* Topbar */}
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 py-6 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3">
          <img src={imageCompany.logo} alt="Company Logo" className="w-10 h-10" />
          <div>
            <p className="text-gray-500 text-sm">Home / Company / {imageCompany.name}</p>
          </div>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="p-2 px-3 sm:p-2.5 sm:px-3 rounded btn hover:bg-indigo-700 bg-indigo-600 text-white font-bold sm:text-[1rem] flex items-center justify-center gap-3"
        >
          <FaPlus className="mt-1" /> Post a job
        </button>
      </div>

{/* Overlay Form */}
{showForm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-bgHome bg-opacity-50 overflow-auto p-4">
    <div className="bg-white rounded-lg shadow-xl relative w-full max-w-lg p-6 mx-auto my-10">
      <h2 className="text-xl font-bold mb-4 text-link">Post a New Job</h2>

      <form onSubmit={handlePostJob} className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Job Title"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company Name"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={employmentType}
          onChange={(e) => setEmploymentType(e.target.value)}
          placeholder="Employment Type (Full-time, etc.)"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={workLocation}
          onChange={(e) => setWorkLocation(e.target.value)}
          placeholder="Work Location (Remote, On-site)"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category (e.g., Software Development)"
          required
          className="input w-full"
        />
        <input
          type="text"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          placeholder="Level (Junior, Mid, Senior)"
          required
          className="input w-full"
        />
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary (EGP)"
          required
          className="input w-full"
        />

        <label htmlFor="applyBefore" className="label text-[1rem] font-semibold text-link">
          Apply Before
        </label>
        <input
          type="date"
          id="applyBefore"
          value={applyBefore}
          onChange={(e) => setApplyBefore(e.target.value)}
          required
          className="input w-full"
        />

        <label className="label text-[1rem] font-semibold">Tags</label>
        <div className="flex gap-2 mb-3 flex-wrap">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Enter a tag"
            className="input text-[1rem] font-semibold flex-1"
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
              className="px-2 py-1 rounded text-[1rem] bg-toggle text-white flex items-center gap-1"
            >
              {tag}
              <button
                type="button"
                onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                className="text-[1.1rem] cursor-pointer"
              >
                x
              </button>
            </span>
          ))}
        </div>

        <label htmlFor="logo" className="label text-[1rem] mb-1 text-link font-semibold">
          Company Logo
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleLogoChange}
          required
          className="input mb-5 p-2 font-semibold cursor-pointer opacity-80 bg-link focus:bg-bgHome w-full"
          id="logo"
        />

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

        <div className="flex justify-end gap-3 mt-4 flex-wrap">
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn cursor-pointer px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
          >
            Post Job
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </>
  );
}
