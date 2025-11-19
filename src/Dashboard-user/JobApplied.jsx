import { useEffect, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";

export default function JobApplied() {
  const [applications, setApplications] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ هات كل الوظائف اللي المستخدم دا قدم عليها
        const resApps = await fetch(`http://localhost:5000/applications?userId=${userId}`);
        const appsData = await resApps.json();

        // 2️⃣ هات كل الشركات
        const resCompanies = await fetch(`http://localhost:5000/jobs`);
        const companiesData = await resCompanies.json();

        setApplications(appsData);
        setCompanies(companiesData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [userId]);

  const companyId = localStorage.getItem("companyId");

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-indigo-600 font-semibold text-lg">
        <FaSpinner className="animate-spin mb-3 text-indigo-600" size={50} />
        Loading applied jobs...
      </div>
    );
  }

  //  نربط كل Application بالشركة اللي ليها نفس companyId
const mergedData = applications.map((app) => {
  const job = companies.find((j) => j.id === app.jobId); // 👈 هنا نستخدم jobId
  return {
    ...app,
    company: job ? job.company : "Unknown Company",
    title: job ? job.title : "Unknown Title",
    companyLogo: job ? job.logo : "../../../public/images2/company-logo.png",
    location: job ? job.location : "Cairo",
    category: job ? job.category : "No category",
  };
});


  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold  mb-8 text-center text-link">
        Jobs You Applied For
      </h2>

      {mergedData.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You haven’t applied to any jobs yet.
        </p>
      ) : (
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:w-[70%]">
          {mergedData.map((app, i) => (
        <Link to={`/jobs/${app.jobId}`} className="cursor-pointer">
            <>
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-5"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={app.companyLogo}
                  alt={app.companyName}
                  className="w-12 h-12 rounded-md object-cover border"
                />
                
                <div className="flex justify-between align-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {app.jobTitle}
                  </h3>
                  <p className="text-[1rem] text-link font-semibold">{app.company}</p>
                  <p className="text-xl">
                  <span
                    className={`px-2 py-1 text-[1rem] rounded-full font-bold lg:ms-10 ms-7 ${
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
                </p>
                </div>
                
              </div>

              {/* Details */}
              
              <div className="space-y-2">
                  <p className="text-[1.1rem] text-gray-600">
                    <span className=" font-medium text-link ms-1">{app.title}</span> 
                </p>
                <p className="text-[1rem] text-gray-600">
                  <span className="font-semibold text-[1rem">Applied At:</span>{" "}
                  <span className=" font-medium text-link ms-1">{app.appliedAt || "—"}</span>
                </p>
            
                <p className="text-[1rem] text-gray-600">
                  <span className="font-semibold">Location:</span>{" "}
                    <span className=" font-medium text-link ms-1">{app.location}</span> 
                </p>
                <p className="text-[1rem] text-gray-600">
                  <span className="font-semibold">category:</span>{" "}
                    <span className=" font-medium text-link ms-1">{app.category}</span> 
                </p>

                
              </div>
            </div>


          </>

            

        </Link>
            
          ))}
        </div>
      )}
    </div>
    
  );
}
