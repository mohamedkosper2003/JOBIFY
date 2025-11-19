import axios from "axios";
import { useEffect, useState } from "react";
import { Link} from "react-router-dom";

export default function CompanyCard({id, name, description, companyId , tags, logo }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, []);

  // حساب عدد الوظايف الخاصة بالشركة
  const companyJobsCount = jobs.filter(job => job.companyId === companyId).length;

    return (
        <div className="bg-white border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col justify-between h-full">
            {/* Header */}
            <Link to={`/browse-companies/company-profile/${id}`}>
            <div className="flex justify-between items-center mb-4">
                <img
                    src={logo}
                    alt={name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                />
                <span className="text-indigo-600 font-medium bg-indigo-50 py-1 px-2 text-sm whitespace-nowrap">
                    {companyJobsCount+1} Jobs
                </span>
            </div>

            {/* Company Info */}
            <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">
                {name}
            </h3>
            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{description}</p>
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-auto">
                {tags.map((tag) => {
                    const tagStyles = {
                        Technology: "bg-red-100 text-red-600",
                        Business: "border border-amber-500 text-amber-600",
                        Crypto: "bg-indigo-50 text-indigo-600",
                        Education: "bg-blue-100 text-blue-600",
                        Communication: "bg-fuchsia-100 text-fuchsia-600",
                        Design: "border border-green-500 text-green-600",
                    };

                    return (
                        <span
                            key={tag}
                            className={`text-xs px-3 py-1 rounded-full font-medium ${tagStyles[tag] || "bg-gray-100 text-gray-600"
                                }`}
                        >
                            {tag}
                        </span>
                    );
                })}
            </div>
</Link>
        </div>
    );
}
