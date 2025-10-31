import { useState } from "react";
import ApplicationModal from "./ApplicationModal";

const SimilarJobsSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const jobs = [
    {
      id: 1,
      logo: "🎯",
      bgColor: "bg-teal-100",
      company: "Nomad",
      title: "Social Media Assistant",
      location: "Paris, France",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 2,
      logo: "💎",
      bgColor: "bg-cyan-100",
      company: "Netlify",
      title: "Social Media Assistant",
      location: "Paris, France",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 3,
      logo: "📦",
      bgColor: "bg-blue-100",
      company: "Dropbox",
      title: "Brand Designer",
      location: "San Francisco, USA",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 4,
      logo: "💬",
      bgColor: "bg-blue-500",
      company: "Maze",
      title: "Brand Designer",
      location: "San Francisco, USA",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 5,
      logo: "🔷",
      bgColor: "bg-cyan-400",
      company: "Terraform",
      title: "Interactive Developer",
      location: "Hamburg, Germany",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 6,
      logo: "⚡",
      bgColor: "bg-blue-400",
      company: "Udacity",
      title: "Interactive Developer",
      location: "Hamburg, Germany",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 7,
      logo: "📊",
      bgColor: "bg-red-100",
      company: "Packer",
      title: "HR Manager",
      location: "Lucern, Switzerland",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
    {
      id: 8,
      logo: "🔲",
      bgColor: "bg-indigo-600",
      company: "Webflow",
      title: "HR Manager",
      location: "Lucern, Switzerland",
      type: "Full-Time",
      tags: ["Marketing", "Design"],
    },
  ];

  const handleJobClick = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            className="absolute -top-10 right-0 w-64 h-64 opacity-20"
            viewBox="0 0 200 200"
          >
            <line
              x1="0"
              y1="50"
              x2="200"
              y2="0"
              stroke="#4640DE"
              strokeWidth="2"
            />
            <line
              x1="0"
              y1="100"
              x2="200"
              y2="50"
              stroke="#4640DE"
              strokeWidth="2"
            />
            <line
              x1="0"
              y1="150"
              x2="200"
              y2="100"
              stroke="#4640DE"
              strokeWidth="2"
            />
          </svg>

          <svg
            className="absolute -bottom-10 left-0 w-64 h-64 opacity-20"
            viewBox="0 0 200 200"
          >
            <line
              x1="0"
              y1="150"
              x2="200"
              y2="200"
              stroke="#4640DE"
              strokeWidth="2"
            />
            <line
              x1="0"
              y1="100"
              x2="200"
              y2="150"
              stroke="#4640DE"
              strokeWidth="2"
            />
            <line
              x1="0"
              y1="50"
              x2="200"
              y2="100"
              stroke="#4640DE"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <hr className="border-t border-gray-200" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-sans font-semibold text-2xl text-gray-900 tracking-tight">
              Similar Jobs
            </h2>
            <a
              href="#"
              className="text-blue-600 text-sm font-medium hover:underline inline-flex items-center gap-1"
            >
              Show all jobs
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => handleJobClick(job)}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer bg-white"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 ${job.bgColor} rounded flex items-center justify-center flex-shrink-0 text-2xl`}
                    >
                      {job.logo}
                    </div>

                    <div>
                      <h3 className="font-sans font-semibold text-base text-gray-900 mb-1">
                        {job.title}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        {job.company} • {job.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-teal-50 text-teal-600 text-xs font-medium rounded-full border border-teal-200">
                    {job.type}
                  </span>
                  {job.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white text-amber-600 text-xs font-medium rounded-full border border-amber-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedJob && (
        <ApplicationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          jobTitle={selectedJob.title}
          company={selectedJob.company}
          location={selectedJob.location}
          jobType={selectedJob.type}
        />
      )}
    </>
  );
};

export default SimilarJobsSection;
