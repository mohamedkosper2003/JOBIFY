import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";

function Profile() {
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true);
  const {userId} = useParams();

  useEffect(() => {
    fetch(`http://localhost:5000/users/${userId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
        setLoading(false);
        console.log("data profile", data)
      })
      .catch((err) => console.error("Error fetching profile:", err));
  }, [userId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-indigo-600 font-semibold text-lg">
        <FaSpinner className="animate-spin mb-3 text-indigo-600" size={50} />
        Loading profile data...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="flex justify-center items-center">
        <div className="w-full max-w-3xl overflow-hidden rounded-2xl shadow-lg bg-white">
          <div className="text-center bg-indigo-600 text-white py-4">
            <h2 className="text-2xl font-semibold tracking-wide">
              {profile.role === "admin"
                ? "Profile Data Admin"
                : `${profile.userName?.split(" ")[0]}'s Profile Data`}
            </h2>
          </div>

          <table className="w-full text-left border-collapse h-100">
            <tbody>
              <tr className="border-b hover:bg-gray-50 transition">
                <th className="py-3 md:text-xl px-6 font-semibold text-gray-700 w-1/3">
                  Role
                </th>
                <td className="py-3 px-6 md:text-xl text-gray-600 font-medium capitalize">
                  {profile.role}
                </td>
              </tr>

              <tr className="border-b hover:bg-gray-50 transition">
                <th className="py-3 px-6 md:text-xl font-semibold text-gray-700">
                  ID
                </th>
                <td className="py-3 px-6 md:text-xl text-gray-600 font-medium">
                  {profile.id}
                </td>
              </tr>

              <tr className="border-b hover:bg-gray-50 transition">
                <th className="py-3 px-6 md:text-xl font-semibold text-gray-700">
                  Username
                </th>
                <td className="py-3 px-6 md:text-xl text-gray-600 font-medium">
                  {profile.userName}
                </td>
              </tr>

              <tr className="border-b hover:bg-gray-50 transition">
                <th className="py-3 px-6 md:text-xl font-semibold text-gray-700">
                  Email
                </th>
                <td className="py-3 px-6 md:text-xl text-gray-600 font-medium">
                  {profile.email}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Profile;
