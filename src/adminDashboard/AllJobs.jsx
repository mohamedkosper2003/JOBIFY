import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaTrash, FaEdit } from "react-icons/fa";

export default function AllJobs() {
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null); 

  useEffect(() => {
    const getAllJobs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/jobs");
        setJobs(res.data);
      } catch (err) {
        console.error(err);
        toast.error("something is wrong when get all jobs by admin");
      }
    };
    getAllJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await axios.delete(`http://localhost:5000/jobs/${id}`);
      setJobs(jobs.filter((j) => j.id !== id));
      toast.success("Job deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting job");
    }
  };

  const openEdit = (job) => {
    setEditingJob({ ...job });
  };

  const saveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:5000/jobs/${editingJob.id}`,
        editingJob
      );

      setJobs(jobs.map((j) => (j.id === editingJob.id ? editingJob : j)));

      toast.success("Job updated!");
      setEditingJob(null);
    } catch (err) {
      console.error(err);
      toast.error("Error updating job");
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

      {editingJob && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white w-[450px] p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-link">Edit Job</h2>

            {/* فورم التعديل */}
            <div className="space-y-3">
            <p className="text-gray-500 my-2 font-semibold">Title</p>
              <input
                className="w-full border p-2 rounded text-link"
                placeholder="Title"
                value={editingJob.title}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, title: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Location</p>
              <input
                className="w-full border p-2 rounded text-link"
                placeholder="Location"
                value={editingJob.location}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, location: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Category</p>
              <input
                className="w-full border p-2 rounded text-link"
                placeholder="Category"
                value={editingJob.category}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, category: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Salary</p>
              <input
                className="w-full border p-2 rounded text-link"
                placeholder="Industry"
                value={editingJob.salary}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, salary: e.target.value })
                }
              />
            <p className="text-gray-500 my-2 font-semibold">Description</p>
              <textarea
                className="w-full border p-2 rounded text-link"
                placeholder="Description"
                value={editingJob.description}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, description: e.target.value })
                }
              />
            </div>

            {/* الأزرار */}
            <div className="flex justify-end mt-5 gap-3">
              <button
                onClick={() => setEditingJob(null)}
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

      {/* لو مفيش وظائف */}
      {jobs.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You haven’t applied to any jobs yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-[100%]">
          {jobs.map((app, i) => (
            <Link className="cursor-pointer" key={i}>
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-5 relative">

                <div className="absolute top-3 right-3 flex gap-3">
                  <FaEdit
                    onClick={() => openEdit(app)}
                    className="text-blue-600 cursor-pointer hover:text-blue-800"
                    size={18}
                  />
                  <FaTrash
                    onClick={() => deleteJob(app.id)}
                    className="text-red-600 cursor-pointer hover:text-red-800"
                    size={18}
                  />
                </div>

                {/* Header */}
                <div className="flex items-center gap-3">
                  <img
                    src={app.logo}
                    alt="Name: "
                    className="w-12 h-12 rounded-md object-cover border"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {app.name}
                    </h3>
                    <p className="text-[1rem] text-link font-semibold">
                      {app.company}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 mt-3">

                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">Title:</span>{" "}
                    <span className="font-semibold text-link ms-1">{app.title}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">Location:</span>{" "}
                    <span className="font-semibold text-link ms-1">{app.location}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">Category:</span>{" "}
                    <span className="font-semibold text-link ms-1">{app.category}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600 line-clamp-2">
                    <span className="font-semibold">Description:</span>{" "}
                    <span className="font-semibold ms-1 text-link">{app.description}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">salary:</span>{" "}
                    <span className="font-semibold text-link ms-1">{app.salary}$</span>
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2 items-center">
                    {app.tags.map((tag, index) => (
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
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
