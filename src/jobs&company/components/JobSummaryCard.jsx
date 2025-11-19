import { useState } from "react";
import ApplicationModal from "./ApplicationModal";

const JobSummaryCard = ({ job }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  if (!job) return null;

  return (
    <>
      <section className="pb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-gray-200 rounded-md shadow-sm px-5 sm:px-6 py-5 flex items-center justify-between gap-4">
            {/* Left: Logo + Title + Meta */}
            <div className="flex items-center gap-4 min-w-0">
              {/* Company Logo -  ديناميكي */}
              <div className="w-14 h-12 overflow-hidden rounded">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "../images2/company-logo.png"; // fallback
                  }}
                />
              </div>

              <div className="min-w-0">
                {/*  ديناميكي */}
                <h2 className="text-[18px] sm:text-[20px] font-bold text-gray-800 truncate">
                  {job.title}
                </h2>
                <p className="text-[13px] text-gray-500">
                  {job.company} • {job.location} • {job.employmentType}
                </p>
              </div>
            </div>

            {/* Right: Share + Apply */}
            <div className="flex items-center gap-4 shrink-0">
              {/* Share icon */}
              <button
                className="text-gray-400 hover:text-gray-600 p-2 rounded-md"
                title="Share"
              >
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.6 13.5l7.8 5M16.4 6.5l-7.8 5" />
                </svg>
              </button>

              <button
                onClick={() => setIsModalOpen(true)}
                className="btn bg-blue-800 font-semibold px-8 py-2 hover:bg-indigo-600 transition-colors text-white rounded cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal  ديناميكي */}
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        jobTitle={job.title}
        company={job.company}
        location={job.location}
        jobType={job.employmentType}
        jobId={job.id}
        jobLogo={job.logo} //  إضافة اللوجو
      />
    </>
  );
};

export default JobSummaryCard;