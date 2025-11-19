import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaTrash, FaEdit } from "react-icons/fa";

export default function AllApplications() {
  const [applications, setApplications] = useState([]);
  const [editingApp, setEditingApp] = useState(null); // ⭐ فورم التعديل

  useEffect(() => {
    const getAll = async () => {
      try {
        const res = await axios.get("http://localhost:5000/applications");
        setApplications(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Error fetching applications");
      }
    };
    getAll();
  }, []);

  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;

    try {
      await axios.delete(`http://localhost:5000/applications/${id}`);
      setApplications(applications.filter((a) => a.id !== id));
      toast.success("Application deleted");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting application");
    }
  };

  const openEdit = (app) => {
    setEditingApp({ ...app });
  };

  const saveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:5000/applications/${editingApp.id}`,
        editingApp
      );

      setApplications(
        applications.map((a) =>
          a.id === editingApp.id ? editingApp : a
        )
      );

      toast.success("Application updated!");
      setEditingApp(null);
    } catch (err) {
      console.error(err);
      toast.error("Error updating application");
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">

      {editingApp && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white w-[450px] p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-link">Edit Application</h2>

            <div className="space-y-3">
                    <span className="text-gray-500 font-semibold">Location</span>{" "}
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Full Name"
                value={editingApp.fullName}
                onChange={(e) =>
                  setEditingApp({ ...editingApp, fullName: e.target.value })
                }
              />
                    <span className="text-gray-500 font-semibold">Email</span>{" "}
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Email"
                value={editingApp.email}
                onChange={(e) =>
                  setEditingApp({ ...editingApp, email: e.target.value })
                }
              />
                    <span className="text-gray-500 font-semibold">Phone</span>{" "}
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Phone"
                value={editingApp.phone}
                onChange={(e) =>
                  setEditingApp({ ...editingApp, phone: e.target.value })
                }
              />
                    <span className="text-gray-500 font-semibold">Current Job</span>{" "}
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Current Job"
                value={editingApp.currentJob}
                onChange={(e) =>
                  setEditingApp({ ...editingApp, currentJob: e.target.value })
                }
              />
                    <span className="text-gray-500 font-semibold">linked In</span>{" "}
              <input
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="LinkedIn"
                value={editingApp.linkedinUrl}
                onChange={(e) =>
                  setEditingApp({ ...editingApp, linkedinUrl: e.target.value })
                }
              />
                    <span className="text-gray-500 font-semibold">Additional Info</span>{" "}
              <textarea
                className="w-full border p-2 rounded text-link font-semibold"
                placeholder="Additional Info"
                value={editingApp.additionalInfo}
                onChange={(e) =>
                  setEditingApp({ ...editingApp, additionalInfo: e.target.value })
                }
              />
            </div>

            <div className="flex justify-end mt-5 gap-3">
              <button
                onClick={() => setEditingApp(null)}
                className="px-4 py-2 bg-gray-500 text-white rounded cursor-pointer"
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

      {/* لو مفيش Applications */}
      {applications.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You haven’t applied to any jobs yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-[100%]">

          {applications.map((app, i) => (
            <Link className="cursor-pointer" key={i}>
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-5 relative">

                <div className="absolute top-3 right-3 flex gap-3">
                  <FaEdit
                    onClick={() => openEdit(app)}
                    className="text-blue-600 cursor-pointer hover:text-blue-800"
                    size={18}
                  />
                  <FaTrash
                    onClick={() => deleteApplication(app.id)}
                    className="text-red-600 cursor-pointer hover:text-red-800"
                    size={18}
                  />
                </div>

                <div className="flex justify-between items-center gap-3">
                  <img
                    src={app.logo}
                    alt={app.fullName}
                    className="w-18 h-20 rounded-xl object-cover border"
                  />

                  <span
                    className={`px-2 py-1 text-[1rem] rounded-full font-bold ${
                      app.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : app.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : app.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {app.status || "Pending"}
                  </span>
                </div>

                <div className="space-y-2">

                  <p className="text-[1.1rem] text-gray-600 my-5">
                    <span className="font-semibold">Name:</span>{" "}
                    <span className="text-link font-semibold ms-1">{app.fullName}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">Current Job:</span>{" "}
                    <span className="font-medium text-link ms-1">{app.currentJob}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600 my-5">
                    <span className="font-semibold">Email:</span>{" "}
                    <span className="font-medium text-link ms-1">{app.email}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600 my-5">
                    <span className="font-semibold">Phone:</span>{" "}
                    <span className="font-medium text-link ms-1">{app.phone}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">Additional Info:</span>{" "}
                    <span className="font-medium text-link ms-1 line-clamp-2">
                      {app.additionalInfo}
                    </span>
                  </p>

                  <p className="text-[1rem] text-gray-600 my-5">
                    <span className="font-semibold">LinkedIn:</span>{" "}
                    <span className="font-medium text-link ms-1">{app.linkedinUrl}</span>
                  </p>

                  <p className="text-[1rem] text-gray-600 my-5">
                    <span className="font-semibold">Applied At:</span>{" "}
                    <span className="font-medium text-link ms-1">{app.appliedAt}</span>
                  </p>

                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
