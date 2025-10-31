import avatar1 from "../../../public/images2/avatar-1.jpg";
import avatar2 from "../../../public/images2/avatar-2.png";
import avatar3 from "../../../public/images2/avatar-3.jpg";
import avatar4 from "../../../public/images2/avatar-4.png";
import avatar5 from "../../../public/images2/avatar-5.jpg";
import avatar6 from "../../../public/images2/avatar-6.png";
import avatar7 from "../../../public/images2/avatar-7.png";
import avatar8 from "../../../public/images2/avatar-8.jpg";
import avatar9 from "../../../public/images2/avatar-9.png";
import avatar10 from "../../../public/images2/avatar-10.jpg";
import { useState } from "react";
import { MdFilterListAlt } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const applicants = [
  { id: 1, name: "Jake Gyll", role: "Designer", stage: "Interview", date: "13 July, 2021", score: 0.0, avatar: avatar1 },
  { id: 2, name: "Guy Hawkins", role: "JavaScript Dev", stage: "Interview", date: "13 July, 2021", score: 0.0, avatar: avatar2 },
  { id: 3, name: "Cyndy Lillibridge", role: "Golang Dev", stage: "Shortlisted", date: "12 July, 2021", score: 4.5, avatar: avatar3 },
  { id: 4, name: "Rodolfo Goode", role: "NET Dev", stage: "Declined", date: "11 July, 2021", score: 3.75, avatar: avatar4 },
  { id: 5, name: "Leif Floyd", role: "Graphic Design", stage: "Hired", date: "11 July, 2021", score: 4.8, avatar: avatar5 },
  { id: 6, name: "Jenny Wilson", role: "Designer", stage: "Hired", date: "9 July, 2021", score: 4.6, avatar: avatar6 },
  { id: 7, name: "Jerome Bell", role: "Designer", stage: "Interviewed", date: "5 July, 2021", score: 4.0, avatar: avatar7 },
  { id: 8, name: "Eleanor Pena", role: "Designer", stage: "Declined", date: "5 July, 2021", score: 3.9, avatar: avatar8 },
  { id: 9, name: "Darrell Steward", role: "Designer", stage: "Shortlisted", date: "3 July, 2021", score: 4.2, avatar: avatar9 },
  { id: 10, name: "Floyd Miles", role: "Designer", stage: "Interviewed", date: "1 July, 2021", score: 4.1, avatar: avatar10 },
];

export default function AllApplicants() {
  const [search, setSearch] = useState("");

  const filtered = applicants.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
        <div className="p-6">
        
        {/* Filter Row */}
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-gray-200 pb-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Total Applicants : <span className="font-bold">19</span>
          </h2>     

          <div className="flex items-center gap-2">
            {/* Search Box */}
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
              <input
                type="text"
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
              <button className="px-4 btn  py-2 text-sm font-bold text-white bg-[#4640DE] border border-[#4640DE] rounded-r-md">
                Table View
              </button>
            </div>
  </div>
</div>


        <div className="overflow-x-auto bg-white shadow-sm border border-gray-200 rounded-lg">
        <table className="min-w-full text-sm">
        <thead className="bg-white border-b text-gray-500 text-sm">
            <tr>
              <th className="px-4 py-3 text-left">Full Name</th>
              <th className="px-4 py-3 text-left">Score</th>
              <th className="px-4 py-3 text-left">Hiring Stage</th>
              <th className="px-4 py-3 text-left">Applied Date</th>
              <th className="px-4 py-3 text-left">Job Role</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={a.avatar}
                    alt={a.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-link font-bold">{a.name}</span>
                </td>
                <td className="px-4 py-3 text-toggle font-bold">{a.score}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      a.stage === "Interview"
                        ? "bg-yellow-100 text-yellow-700"
                        : a.stage === "Shortlisted"
                        ? "bg-purple-100 text-purple-700"
                        : a.stage === "Declined"
                        ? "bg-red-100 text-red-700"
                        : a.stage === "Hired"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {a.stage}
                  </span>
                </td>
                <td className="px-4 py-3 text-black font-bold">{a.date}</td>
                <td className="px-4 py-3 text-gray-700 font-bold">{a.role}</td>
                <td className="px-4 py-3">
                <Link to="/dashboard-company/see-applicants">
                <button className="border btn bg-[#E9EBFD] border-[#4640DE] text-[#4640DE] px-4 py-1.5 rounded-md font-bold hover:bg-[#4640DE] hover:text-white transition-all">
                      See Application
                    </button>
</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
            <div className="flex justify-end items-center gap-3 p-4 text-sm text-gray-600">
          <button className="p-2 bg-transparent text-link border-none btn font-bold rounded hover:bg-link hover:text-white">
         <FaArrowLeft />
         </button>
          <span className="px-3 py-1 rounded-md bg-[#4640DE] text-white font-bold text-[1.1rem]">1</span>
        <button className="p-2 bg-transparent text-link btn border-none font-bold  rounded hover:bg-link hover:text-white">
         <FaArrowRight />
  </button>
</div>


      </div>
    </div>
  );
}
