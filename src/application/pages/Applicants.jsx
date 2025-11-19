import { useEffect, useState } from "react";
import { MdFilterListAlt } from "react-icons/md";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";

export default function AllApplicants() {
const [search, setSearch] = useState("");
const [applications, setApplications] = useState([]);

const companyId = localStorage.getItem("companyId");
console.log("companyId" , companyId);

useEffect(() => {
  axios.get("http://localhost:5000/applications")
    .then((res) => {
      // فلترة الطلبات الخاصة بالشركة فقط
      const filteredByCompany = res.data.filter(
        (app) => app.companyId?.toString() === companyId
      );
      setApplications(filteredByCompany);
    })
    .catch((err) => console.log(err));
}, [companyId]);

// فلترة حسب الاسم
const filtered = applications.filter((app) =>
  app.fullName?.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="p-6">
      {/* Filter Row */}
      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-gray-200 pb-3">
        <h2 className="text-lg font-semibold text-gray-900">
          Total Applicants :{" "}
          <span className="font-bold">{applications.length}</span>
        </h2>

        <div className="flex items-center gap-2">
          {/* Search Box */}
          <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Applicants"
              className="px-3 py-2 text-sm focus:outline-none text-link font-medium"
            />
            <button className="px-3 text-gray-500">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>

          {/* Filter Button */}
          <button className="flex justify-center items-center border btn font-bold bg-white border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-100 gap-2">
            <MdFilterListAlt />Filter
          </button>

          {/* View Switch Buttons */}
          <div className="flex bg-gray-100 rounded-md">
            <button className="px-4 btn py-2 text-sm font-bold text-white bg-[#4640DE] border border-[#4640DE] rounded-r-md">
              Table View
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-sm border border-gray-200 rounded-lg mt-4">
        <table className="min-w-full text-sm">
          <thead className="bg-white border-b text-gray-500 text-sm">
            <tr>
              <th className="px-4 py-3 text-left">Full Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Current Job</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Applied Date</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={app.logo || "/default-avatar.png"}
                    alt={app.fullName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-link font-bold">{app.fullName}</span>
                </td>
                <td className="px-4 py-3 text-gray-800 font-medium">{app.email}</td>
                <td className="px-4 py-3 text-gray-800 font-medium">{app.currentJob}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-bold ${
                      app.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : app.status === "interview"
                        ? "bg-blue-100 text-blue-700"
                        : app.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : app.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-800 font-medium">
                  {new Date(app.appliedAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link to={`/dashboard-company/${app.id}/see-applicants`}>
                    <button className="border btn bg-[#E9EBFD] border-[#4640DE] text-[#4640DE] px-4 py-1.5 rounded-md font-bold hover:bg-[#4640DE] hover:text-white transition-all">
                      See Application
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-3 p-4 text-sm text-gray-600">
          <button className="p-2 bg-transparent text-link border-none btn font-bold rounded hover:bg-link hover:text-white">
            <FaArrowLeft />
          </button>
          <span className="px-3 py-1 rounded-md bg-[#4640DE] text-white font-bold text-[1.1rem]">
            1
          </span>
          <button className="p-2 bg-transparent text-link btn border-none font-bold rounded hover:bg-link hover:text-white">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
