import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";

export default function AllUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getAllUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        toast.error("something is wrong when get all users by admin");
      }
    };
    getAllUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user permanently?")) return;

    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
      toast.success("User deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting user");
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      {users.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You haven’t applied to any companies yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-[100%]">
          {users.map((app, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-5 relative"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-30">
                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">UserName:</span>{" "}
                    <span className=" font-medium text-link ms-1">{app.userName}</span>
                  </p>
                  <p className="text-[1rem] text-gray-600 my-3">
                    <span className="font-semibold">Email:</span>{" "}
                    <span className=" font-medium text-link ms-1">{app.email}</span>
                  </p>
                  <p className="text-[1rem] text-gray-600">
                    <span className="font-semibold">Role:</span>{" "}
                    <span className=" font-medium text-link ms-1">{app.role}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => deleteUser(app.id)}
                className="absolute bottom-3 right-3 text-red-600 hover:text-red-800 cursor-pointer"
              >
                <FaTrash size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
