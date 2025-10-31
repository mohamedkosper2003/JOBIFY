import { useState } from "react";
import HeroSection from "../components/HeroSection";
import JobFilters from "../components/JobFilters";
import JobCard from "../components/JobCard";
import Pagination from "../components/Pagination";
import { jobsData } from "../data/jobs";
import heroImage from "../../assets/images/line-home.png";

export default function JobsPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 7;
    const indexOfLastJob = currentPage * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = jobsData.slice(indexOfFirstJob, indexOfLastJob);

    const totalPages = Math.ceil(jobsData.length / jobsPerPage);

    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <HeroSection
                title="Find your"
                subTitle=" dream job"
                image={heroImage}
                parag="Find your next career at companies like HubSpot, Nike, and Dropbox"
            />
            <section className="bg-white">
                <div className="container mx-auto py-12 flex flex-col lg:flex-row gap-8 px-4">
                    <JobFilters />

                    <div className="w-full">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                            <div>
                                <h1 className="font-clash text-2xl font-semibold text-gray-800">
                                    All Jobs
                                </h1>
                                <p className="text-sm text-gray-500">
                                    Showing {indexOfFirstJob + 1}–
                                    {Math.min(indexOfLastJob, jobsData.length)} of {jobsData.length} results
                                </p>
                            </div>
                        </div>

                        {/* Job Cards */}
                        <div className="space-y-4">
                            {currentJobs.map((job) => (
                                <JobCard key={job.id} job={job} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <Pagination
                            totalPages={totalPages}
                            currentPage={currentPage}
                            onPageChange={handlePageChange}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
