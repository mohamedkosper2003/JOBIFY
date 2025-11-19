import { Link, NavLink, useParams } from "react-router-dom";
import team1 from "../../../public/images2/team-1.png";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { FaInstagram, FaLinkedin, FaUser } from "react-icons/fa6";
import { RxTwitterLogo } from "react-icons/rx";
import { BsGlobe2 } from "react-icons/bs";
import { useEffect, useState } from "react";
import axios from "axios";
export default function ResumeCv() {

  const [applications, setApplications] = useState([]);
    const { id } = useParams(); // 
  useEffect(() => {
    axios.get("http://localhost:5000/applications")
      .then((res) => {
        setApplications(res.data);
      })
      .catch((err) => console.log(err));
  }, []);


  return (
    <div className="flex gap-6 ">
      {/* LEFT SIDEBAR CARD */}
       <aside className="w-[320px] bg-white p-6 rounded-lg shadow-sm border border-gray-100">
       {applications
  .filter((application) => String(application.id) === String(id))
  .map((application) => (
        <div key={application.id} className="mb-10 border-b border-gray-100 pb-6 last:border-none">
          {/* --- Profile Section --- */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm overflow-hidden">
              <img
                src={application.logo || team1}
                alt={application.fullName}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            <div>
              <div className="font-semibold text-lg text-link">{application.fullName}</div>
              <div className="text-sm text-gray-500 font-bold">{application.currentJob}</div>
              <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1">
                ★ <span className="text-gray-700">5.0</span> {/* مؤقتًا قيمة ثابتة */}
              </div>
            </div>
          </div>

          {/* --- Job Info --- */}
          <div className="mt-6 bg-gray-50 p-3 rounded-md border border-gray-100">
            <div className="text-xs text-gray-600 mb-1 font-semibold">Applied Job</div>
            <div className="font-medium">{application.role || "Frontend Developer"}</div>
            <div className="text-xs text-gray-600 font-semibold">
              {application.status} • {new Date(application.appliedAt).toLocaleDateString()}
            </div>
          </div>

          {/* --- Stage Progress --- */}
          <div className="mt-6">
            <div className="text-xs text-gray-700 mb-2">Stage</div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  application.status === "pending"
                    ? "w-1/4 bg-yellow-400"
                    : application.status === "interview"
                    ? "w-2/4 bg-blue-500"
                    : application.status === "accepted"
                    ? "w-full bg-green-500"
                    : "w-1/5 bg-red-400"
                }`}
              ></div>
            </div>
            <div className="text-xs text-gray-700 mt-1 font-bold capitalize">
              {application.status}
            </div>
          </div>

          {/* --- Contact Info --- */}
          <div className="mt-8">
            <div className="text-gray-500 font-semibold mb-2 text-lg">Contact</div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center text-[1rem]">
                <HiOutlineMail className="mt-1 me-3" size={20} />
                {application.email}
              </li>
              <li className="flex items-center text-[1rem]">
                <FiPhoneCall className="mt-1 me-3" size={20} />
                {application.phone}
              </li>
              <li className="flex items-center">
                <FaInstagram className="mt-1 me-3" size={20} />
                <a
                  href={application.instagramUrl || "#"}
                  className="text-indigo-600 hover:underline text-[1rem]"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center">
                <RxTwitterLogo className="mt-1 me-3" size={20} />
                <a
                  href={application.twitterUrl || "#"}
                  className="text-indigo-600 hover:underline text-[1rem]"
                >
                  Twitter
                </a>
              </li>
              <li className="flex items-center">
                <BsGlobe2 className="mt-1 me-3" size={20} />
                <a
                  href={application.portfolioUrl}
                  className="text-indigo-600 hover:underline text-[1rem]"
                >
                  Website
                </a>
              </li>
            </ul>
          </div>
        </div>
      ))}
    </aside>

    {/* CV */}
<section className="flex-1">
 {applications
  .filter((application) => String(application.id) === String(id))
  .map((app) => (
    <div
      key={app.id}
      className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6"
    >
      {/* Tabs and More Actions */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex gap-4">
      <Link to={`/dashboard-company/${app.id}/see-applicants`}>
        <button
          className={`px-3 py-2 text-sm cursor-pointer ${
               " text-gray-600 font-medium"
          }`}
        >
          Applicant Profile
        </button>
      </Link>

      <NavLink to={`/dashboard-company/${app.id}/see-applicants/resume`}>
        <button
             className={`px-3 py-2 text-sm cursor-pointer ${
               "border-b-2 border-indigo-600 text-indigo-600 font-medium"
          }`}
        >
          Resume
        </button>
      </NavLink>
    </div>
        <button className="px-3 py-2 rounded-md bg-indigo-50 text-indigo-600 text-sm font-medium">
          More Action
        </button>
      </div>     

      {/* CV IMAGES */}
      <div className="flex justify-center align-center">
      <img src={app.cv} alt="No Cv Image" className="w-[85%] "></img>
      </div>
      {/* Status & Applied Date */}
      <div className="mt-2 text-sm text-gray-700">
        <div className="mb-3">
          <span className="font-semibold text-[1rem]">Status: </span>
          <span className={`h-full text-[1rem] font-bold ${
                       app.status === "pending"
                          ? "w-1/4 text-yellow-400"
                          : app.status === "interview"
                          ? "w-2/4 text-blue-500"
                          : app.status === "accepted"
                          ? "w-full text-green-500"
                          : "w-1/5 text-red-400"
                      }`}>{app.status}</span>
        </div>
        <div>
          <span className="font-semibold text-[1rem]">Applied Date: </span>
         <span className="text-[1rem] font-bold text-link"> {new Date(app.appliedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  ))}
</section>



        </div>

)
}
