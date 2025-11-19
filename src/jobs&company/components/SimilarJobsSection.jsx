import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function SimilarJobs() {
  const { id } = useParams();
  const [currentJob, setCurrentJob] = useState(null);
  const [similarJobs, setSimilarJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // 1️⃣ Fetch all jobs
        const { data: jobs } = await axios.get("http://localhost:5000/jobs");

        // 2️⃣ Get the current job
        const job = jobs.find((job) => job.id === Number(id));
        setCurrentJob(job);

        if (!job) return setSimilarJobs([]);

        // 3️⃣ Filter similar jobs
        const filtered = jobs.filter(
          (j) =>
            j.id !== job.id &&
            (
              j.title.toLowerCase().includes(job.title.split(" ")[0].toLowerCase()) ||
              j.category === job.category ||
              j.location === job.location ||
              j.workLocation === job.workLocation
            )
        );

        setSimilarJobs(filtered);
      } catch (error) {
        console.error("Error fetching similar jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [id]);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading similar jobs...</p>;

  if (!similarJobs.length)
    return (
      <p className="text-center mt-10 text-[1.1rem] text-white font-bold">
        No similar jobs found.
      </p>
    );

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
        Similar Jobs to {currentJob?.title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {similarJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
              {job.logo ? (
                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-14 h-14 rounded-lg object-cover"
                />
              ) : (
                <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-semibold">
                  {job.company?.[0]}
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-500">{job.company}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {job.description || "No description available."}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap justify-between items-center text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1">
                <i className="ri-map-pin-line text-indigo-500"></i>
                {job.location}
              </span>
              <span className="flex items-center gap-1 capitalize">
                <i className="ri-briefcase-line text-indigo-500"></i>
                {job.workLocation}
              </span>
            </div>

            {/* Button */}
            <Link
              to={`/job/${job.id}`}
              className="block text-center bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition-all"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
