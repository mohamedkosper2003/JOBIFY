import JobSummaryCard from "../components/JobSummaryCard";
import JobDetailsSection from "../components/JobDetailsSection";
import JobPerksSection from "../components/JobPerksSection";
import CompanyInfoSection from "./CompanyInfoSection";
import SimilarJobsSection from "../components/SimilarJobsSection";

const JobBreadcrumbs = ({ job }) => {
  if (!job) return null;

  return (
    <>
      <div className="bg-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-[13px] text-gray-400 py-4">
            Home / Companies / {job.company} /{" "}
            <span className="text-gray-800 font-medium">{job.title}</span>
          </nav>
        </div>
      </div>

      <JobSummaryCard job={job} />
      <JobDetailsSection job={job} />
      <JobPerksSection job={job} />
      <CompanyInfoSection job={job} />
      <SimilarJobsSection job={job} />
    </>
  );
};

export default JobBreadcrumbs;