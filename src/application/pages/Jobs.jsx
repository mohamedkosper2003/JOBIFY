import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Pencil, Trash2, MapPin, Briefcase } from "lucide-react";

export default function Jobs() {
  const { id } = useParams(); // ID الشركة
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);
  const [editedData, setEditedData] = useState({});

  // ------------------- جلب الوظائف الخاصة بالشركة -------------------
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/jobs");
        const data = await res.json();
        const companyJobs = data.filter((job) => job.companyId === Number(id));
        setJobs(companyJobs);
      } catch (error) {
        toast.error("An Error occurred while loading the page",error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [id]);

  // ------------------- تأكيد الحذف -------------------
  const handleDelete = (jobId) => {
    toast.info(
      <div className="text-center">
        <p className="font-semibold mb-2"> Are you sure you want to delete this job ?</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={async () => {
              await fetch(`http://localhost:5000/jobs/${jobId}`, {
                method: "DELETE",
              });
              setJobs(jobs.filter((j) => j.id !== jobId));
              toast.dismiss();
              toast.success("The job was successfully deleted");
            }}
            className="bg-red-600 text-white px-3 py-1 rounded-lg"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="bg-gray-300 text-gray-700 px-3 py-1 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </div>,
      { autoClose: false }
    );
  };

  // ------------------- تعديل وظيفة -------------------
  const handleEdit = (job) => {
    setEditingJob(job.id);
    setEditedData(job);
  };

  const handleSaveEdit = async () => {
    try {
      await fetch(`http://localhost:5000/jobs/${editingJob}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedData),
      });
      setJobs(
        jobs.map((job) =>
          job.id === editingJob ? { ...editedData } : job
        )
      );
      setEditingJob(null);
      toast.success("The job was successfully Edited");
    } catch (error) {
      toast.error("An Error occurred while Edit the page" , error);
    }
  };

  // ------------------- تصميم الصفحة -------------------
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-gray-500 animate-pulse"> The job is being updated Please Wait....</p>
      </div>
    );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-[#635BFF] mb-8 text-center">
         All company jobs
        </h1>

        {jobs.length === 0 ? (
          <div className="text-center text-gray-500 bg-white shadow-sm p-8 rounded-2xl">
            <p>No Job Added From Company</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-200 text-link font-semibold text-[1rem]"
              >
                {editingJob === job.id ? (
                  // ----------- وضع التعديل -----------
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editedData.title}
                      onChange={(e) =>
                        setEditedData({
                          ...editedData,
                          title: e.target.value,
                        })
                      }
                      className="border border-gray-300 p-2 rounded-lg w-full text-link font-semibold text-[1rem]"
                      placeholder="Job Title"
                    />
                    <input
                      type="text"
                      value={editedData.salary}
                      onChange={(e) =>
                        setEditedData({
                          ...editedData,
                          salary: e.target.value,
                        })
                      }
                      className="border border-gray-300 p-2 rounded-lg w-full text-link font-semibold text-[1rem]"
                      placeholder="salary"
                    />
                    <textarea
                      value={editedData.description}
                      onChange={(e) =>
                        setEditedData({
                          ...editedData,
                          description: e.target.value,
                        })
                      }
                      className="border border-gray-300 p-2 rounded-lg w-full"
                      placeholder="Description"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveEdit}
                        className="bg-[#635BFF] text-white px-5 py-2 rounded-lg cursor-pointer btn border-white"
                      >
                       Save Edit
                      </button>
                      <button
                        onClick={() => setEditingJob(null)}
                        className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg cursor-pointer btn border-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // ----------- وضع العرض -----------
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-800 mb-1">
                        {job.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Briefcase size={16} /> {job.employmentType}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={16} /> {job.location}
                        </span>
                        <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">
                          {job.workLocation}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-1">
                        💰 Salary:{" "}
                        <span className="font-semibold">{job.salary} EGP</span>
                      </p>
                      <p className="text-gray-500 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    <div className="flex gap-3 mt-4 md:mt-0">
                      <button
                        onClick={() => handleEdit(job)}
                        className="flex items-center gap-1 cursor-pointer px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                      >
                        <Pencil size={18} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="flex items-center cursor-pointer gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                      >
                        <Trash2 size={18} /> Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
