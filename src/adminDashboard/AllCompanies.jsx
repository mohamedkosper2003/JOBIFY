import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaTrash, FaEdit } from "react-icons/fa";

export default function AllCompanies() {
  const [companies, setCompanies] = useState([]);
  const [editingCompany, setEditingCompany] = useState(null); // ⭐ البيانات الحالية قبل التعديل

  useEffect(() => {
    const getAll = async () => {
      try {
        const res = await axios.get("http://localhost:5000/companies");
        setCompanies(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Error getting companies");
      }
    };
    getAll();
  }, []);

  const deleteCompany = async (id) => {
    if (!window.confirm("Are you sure you want to delete this company?")) return;

    try {
      await axios.delete(`http://localhost:5000/companies/${id}`);
      setCompanies(companies.filter((c) => c.id !== id));
      toast.success("Company deleted");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting company");
    }
  };

  //  فتح شاشة التعديل
  const openEdit = (company) => {
    setEditingCompany({ ...company }); // نسخة قابلة للتعديل
  };

  //  حفظ التعديل
  const saveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:5000/companies/${editingCompany.id}`,
        editingCompany
      );

      setCompanies(
        companies.map((c) => (c.id === editingCompany.id ? editingCompany : c))
      );

      toast.success("Company updated!");
      setEditingCompany(null);
    } catch (err) {
      console.error(err);
      toast.error("Error updating company");
    }
  };

  const tagStyles = {
    Technology: "bg-red-100 text-red-600",
    Business: "border border-amber-500 text-amber-600",
    Crypto: "bg-indigo-50 text-indigo-600",
    Education: "bg-blue-100 text-blue-600",
    Communication: "bg-fuchsia-100 text-fuchsia-600",
    Design: "border border-green-500 text-green-600",
    Marketing: "bg-pink-100 text-pink-600",
    Remote: "bg-gray-100 text-gray-600",
    Internship: "bg-teal-100 text-teal-600",
    "Part-Time": "bg-yellow-50 text-yellow-600",
    "Full-Time": "bg-emerald-50 text-emerald-600",
  };

  const colorPalette = [
    "bg-rose-100 text-rose-600",
    "bg-orange-100 text-orange-600",
    "bg-amber-100 text-amber-600",
    "bg-lime-100 text-lime-600",
    "bg-green-100 text-green-600",
    "bg-emerald-100 text-emerald-600",
    "bg-teal-100 text-teal-600",
    "bg-sky-100 text-sky-600",
    "bg-blue-100 text-blue-600",
    "bg-indigo-100 text-indigo-600",
    "bg-purple-100 text-purple-600",
    "bg-pink-100 text-pink-600",
  ];

  const getTagStyle = (tag, index) => {
    if (tagStyles[tag]) return tagStyles[tag];
    return colorPalette[index % colorPalette.length];
  };

  return (
    <div className="container mx-auto px-4 py-10">
      {editingCompany && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white w-[450px] p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-black">Edit Company</h2>

            {/* فورم التعديل */}
            <div className="space-y-3">
            <p className="text-gray-500 my-2 font-semibold">Name</p>
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Name"
                value={editingCompany.name}
                onChange={(e) =>
                  setEditingCompany({ ...editingCompany, name: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Location</p>
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Location"
                value={editingCompany.location}
                onChange={(e) =>
                  setEditingCompany({ ...editingCompany, location: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Industry</p>

              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Industry"
                value={editingCompany.industry}
                onChange={(e) =>
                  setEditingCompany({ ...editingCompany, industry: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Description</p>
              
              <textarea
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Description"
                value={editingCompany.description}
                onChange={(e) =>
                  setEditingCompany({
                    ...editingCompany,
                    description: e.target.value,
                  })
                }
              />
            </div>

            {/* الأزرار */}
            <div className="flex justify-end mt-5 gap-3">
              <button
                onClick={() => setEditingCompany(null)}
                className="px-4 py-2 bg-gray-400 text-white rounded cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* لو مفيش شركات */}
      {companies.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No companies found.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-[100%]">
          {companies.map((app, i) => (
            <div
              key={i}
              className="bg-white border relative border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-5"
            >
              {/* أزرار حذف وتعديل */}
              <div className="absolute top-3 right-3 flex gap-3">
                <FaEdit
                  onClick={() => openEdit(app)}
                  className="text-blue-600 cursor-pointer hover:text-blue-800"
                  size={18}
                />
                <FaTrash
                  onClick={() => deleteCompany(app.id)}
                  className="text-red-600 cursor-pointer hover:text-red-800"
                  size={18}
                />
              </div>

              {/* محتوى الكارد */}
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={app.logo}
                  alt="logo"
                  className="w-12 h-12 rounded-md object-cover border"
                />
                <h3 className="text-lg font-bold text-link">{app.name}</h3>
              </div>

              <p className="text-gray-600">
                <strong>Location: </strong> {app.location}
              </p>

              <p className="text-gray-600 my-2">
                <strong>Industry: </strong> {app.industry}
              </p>

              <p className="text-gray-600 line-clamp-2 mb-3">
                <strong>Description: </strong> {app.description}
              </p>

              {/* Tags */}
              <div className="mt-2 flex flex-wrap gap-2 items-center">
                {app.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className={`text-xs px-2 py-1 rounded-full font-medium ${getTagStyle(
                      tag,
                      index
                    )}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
