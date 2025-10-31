import JobSummaryCard from "../components/JobSummaryCard";
import JobDetailsSection from "../components/JobDetailsSection";
import JobPerksSection from "../components/JobPerksSection";
import CompanyInfoSection from "../components/CopmanyInfoSection";
import SimilarJobsSection from "../components/SimilarJobsSection";

const JobBreadcrumbs = () => {
  return (
    <>
    <div className="bg-transparent ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-gray-400 py-4">
          Home / Companies / Nomad /{" "}
          <span className="text-gray-800">Social Media Assistant</span>
        </nav>
      </div>
    </div>
        <JobSummaryCard />
        <JobDetailsSection />
        <JobPerksSection />
        <CompanyInfoSection />
        <SimilarJobsSection />
    </>

  );
};

export default JobBreadcrumbs;
