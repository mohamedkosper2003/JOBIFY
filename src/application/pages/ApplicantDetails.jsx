import { Link, NavLink, useParams } from "react-router-dom";
import team1 from "../../../public/images2/team-1.png";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { FaInstagram, FaLinkedin, FaUser } from "react-icons/fa6";
import { RxTwitterLogo } from "react-icons/rx";
import { BsGlobe2 } from "react-icons/bs";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ApplicantDetails() {
  const [applications, setApplications] = useState([]); // list for sidebar
  const [selectedApplicant, setSelectedApplicant] = useState(null); // single selected app for right section
  const { id } = useParams(); // id of the applicant from URL
  const [status, setStatus] = useState("");
  const [activeTab, setActiveTab] = useState("profile");

  // fetch all applications (for sidebar)
  useEffect(() => {
    axios
      .get("http://localhost:5000/applications")
      .then((res) => {
        // ensure it's an array
        const data = Array.isArray(res.data) ? res.data : [res.data];
        setApplications(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // when id or applications change, set the selected applicant
  useEffect(() => {
    if (!id) return;
    // try to find in already-fetched list first
    const found = applications.find((a) => String(a.id) === String(id));
    if (found) {
      setSelectedApplicant(found);
      setStatus(found.status || "");
    } else {
      // fallback: fetch single item
      axios
        .get(`http://localhost:5000/applications/${id}`)
        .then((res) => {
          setSelectedApplicant(res.data);
          setStatus(res.data.status || "");
        })
        .catch((err) => {
          console.log(err);
          setSelectedApplicant(null);
          setStatus("");
        });
    }
  }, [id, applications]);

  // handler to change status: pending -> interview -> accepted
  const handleStatusChange = async () => {
    if (!selectedApplicant) return;

    let newStatus = status;
    if (status === "pending") newStatus = "interview";
    else if (status === "interview") newStatus = "accepted";
    else newStatus = status; // don't change if already accepted (you can adjust to loop if wanted)

    // optimistic UI update
    setStatus(newStatus);
    setSelectedApplicant((prev) => (prev ? { ...prev, status: newStatus } : prev));
    setApplications((prevApps) =>
      prevApps.map((a) => (String(a.id) === String(selectedApplicant.id) ? { ...a, status: newStatus } : a))
    );

    // persist to server
    try {
      await fetch(`http://localhost:5000/applications/${selectedApplicant.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      console.error("Error updating status:", error);
      // rollback UI if you want (optional)
    }
  };

  if (applications.length === 0 && !selectedApplicant) {
    return <p className="p-6 text-gray-500">Loading...</p>;
  }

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
                  ★ <span className="text-gray-700">5.0</span>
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

            {/* --- Button (doesn't change sidebar button behavior) --- */}
           <button
                    onClick={handleStatusChange}
                    className="mt-4 cursor-pointer inline-block w-full text-center px-4 py-2 rounded-md border border-green-500 text-green-600 hover:bg-green-600 hover:text-white transition"
                  >
                    {status === "pending" ? "Schedule Interview" : status === "interview" ? "Mark as Accepted" : "Accepted "}
                  </button>

                  <button
  onClick={async () => {
    const newStatus = "rejected";
    setStatus(newStatus);
    try {
      await fetch(`http://localhost:5000/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      console.error("Error rejecting applicant:", error);
    }
  }}
  className="mt-2 cursor-pointer inline-block w-full text-center px-4 py-2 rounded-md border border-red-500 text-red-600 hover:bg-red-500 hover:text-white transition"
>
  Reject 
</button>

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
                  <a href={application.instagramUrl || "#"} className="text-indigo-600 hover:underline text-[1rem]">
                    Instagram
                  </a>
                </li>
                <li className="flex items-center">
                  <RxTwitterLogo className="mt-1 me-3" size={20} />
                  <a href={application.twitterUrl || "#"} className="text-indigo-600 hover:underline text-[1rem]">
                    Twitter
                  </a>
                </li>
                <li className="flex items-center">
                  <BsGlobe2 className="mt-1 me-3" size={20} />
                  <a href={application.portfolioUrl} className="text-indigo-600 hover:underline text-[1rem]">
                    Website
                  </a>
                </li>
              </ul>
            </div>
          </div>
        ))}
      </aside>

      {/* RIGHT SECTION */}
      <section className="flex-1">
        {selectedApplicant ? (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            {/* Tabs and More Actions */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div className="flex gap-4">
                <Link to={`/dashboard-company/${selectedApplicant.id}/see-applicants`}>
                  <button
                    onClick={() => setActiveTab("profile")}
                    className={`px-3 py-2 text-sm cursor-pointer ${
                      activeTab === "profile"
                        ? "border-b-2 border-indigo-600 text-indigo-600 font-medium"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Applicant Profile
                  </button>
                </Link>

                <NavLink to={`/dashboard-company/${selectedApplicant.id}/see-applicants/resume`}>
                  <button
                    onClick={() => setActiveTab("resume")}
                    className={`px-3 py-2 text-sm cursor-pointer ${
                      activeTab === "resume"
                        ? "border-b-2 border-indigo-600 text-indigo-600 font-semibold"
                        : "text-gray-500 hover:text-gray-700 font-semibold"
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

            {/* Personal Info */}
            {activeTab === "profile" && (
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3 text-lg">Personal Info</h4>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex align-center">
                    <div className="text-gray-600 text-[1rem] font-semibold my-5">Full Name: </div>
                    <div className="text-link text-[1rem] font-semibold ms-2 my-5 ">{selectedApplicant.fullName}</div>
                  </div>
                  <div className="flex align-center">
                    <div className="text-gray-600 text-[1rem] font-semibold my-5">Email: </div>
                    <div className="text-link text-[1rem] font-semibold ms-2 my-5">{selectedApplicant.email}</div>
                  </div>

                  <div className="flex align-center">
                    <div className="text-gray-600 text-[1rem] font-semibold ">Phone: </div>
                    <div className="text-link text-[1rem] font-semibold ms-2 ">{selectedApplicant.phone}</div>
                  </div>
                  <div className="flex align-center">
                    <div className="text-gray-600 text-[1rem] font-semibold my-2">Current Job: </div>
                    <div className="text-link text-[1rem] font-semibold ms-2 my-2">{selectedApplicant.currentJob}</div>
                  </div>

                  <div className="col-span-2 flex align-center">
                    <div className="text-gray-600 text-[1rem] font-semibold my-2">Additional Info: </div>
                    <div className="text-link text-[1rem] font-semibold ms-2 my-2">{selectedApplicant.additionalInfo}</div>
                  </div>
                </div>

                {/* Schedule Interview Button (changes status) */}
                <div className="mt-6">
                  

              
                </div>
              </div>
            )}

            {/* Resume Tab: show image if present */}
            {activeTab === "resume" && (
              <div className="mt-6 flex justify-center">
                {selectedApplicant.cvImage ? (
                  <img
                    src={selectedApplicant.cvImage}
                    alt={`${selectedApplicant.fullName} CV`}
                    className="w-full max-w-3xl border rounded-md"
                  />
                ) : (
                  <div className="text-gray-500">No CV image available.</div>
                )}
              </div>
            )}

            {/* Portfolio Links & Status at bottom (if you want them on both tabs) */}
            {activeTab === "profile" && (
              <div className="mt-8">
                <h4 className="font-semibold text-gray-800 mb-3">Portfolio</h4>
                <div className="flex flex-col gap-2 text-sm text-[1rem] font-semibold">
                  {selectedApplicant.linkedinUrl && (
                    <a href={selectedApplicant.linkedinUrl} target="_blank" className="text-indigo-600 hover:underline">
                      <div className="flex align-center">
                        <FaLinkedin size={22} />
                        <p className="ms-2"> LinkedIn Profile</p>
                      </div>
                    </a>
                  )}
                  {selectedApplicant.portfolioUrl && (
                    <a href={selectedApplicant.portfolioUrl} target="_blank" className="text-indigo-600 hover:underline ">
                      <div className="flex align-center">
                        <FaUser size={20} />
                        <p className="ms-2"> Profile Link</p>
                      </div>
                    </a>
                  )}
                </div>
                <div className="mt-6 text-sm text-gray-700">
                  <div>
                    <span className="font-semibold text-[1rem]">Applied Date: </span>
                    <span className="text-[1rem] font-bold text-link"> {new Date(selectedApplicant.appliedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              
            )}
            <div className="text-xs text-gray-700 my-5">Stage</div>
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        status === "pending"
                          ? "w-1/4 bg-yellow-400"
                          : status === "interview"
                          ? "w-2/4 bg-blue-500"
                          : status === "accepted"
                          ? "w-full bg-green-500"
                          : "w-1/5 bg-red-400"
                      }`}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-700 mt-1 font-bold capitalize">
                    {status}
                  </div>
                       <div className="my-5 mt-6">
                    <span className="font-semibold text-[1rem] text-gray-500">Status:  </span>
                    <span  className={`h-full ${
                        status === "pending"
                          ? "w-1/4 text-yellow-400 text[1rem] font-semibold"
                          : status === "interview"
                          ? "w-2/4 text-blue-500 text[1rem] font-semibold"
                          : status === "accepted"
                          ? "w-full text-green-500 text[1rem] font-semibold"
                          : "w-1/5 text-red-400 text[1rem] font-semibold"
                      }`}> {status}</span>
                  </div>
          </div>
          
          
        ) : (
          <div className="p-6 text-gray-500">Select an applicant from the left to view details.</div>
        )}
        
      </section>
    </div>
  );
}
