import { useState, useEffect } from "react";
import HeroSection from "../components/HeroSection";
import FilterSidebar from "../components/FilterSidebar";
import JobCard from "../components/JobCard";
import Pagination from "../components/Pagination";
import heroImage from "../../assets/images/line-home.png";
import { useLocation, useNavigate } from "react-router-dom";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  const locationHook = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(locationHook.search);

  const keywordFromHero = params.get("keyword") || "";
  const locationFromHero = params.get("location") || "";
  const categoryFromURL = params.get("category") || "";

  // ******* ➕ الجزء الجديد الخاص بالـ title القادم من Category *******
  const titleFromCategory = params.get("title") || "";
  // *******************************************************************

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 7;

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!jobs.length) return;

    let result = [...jobs];

    // category filter
    if (categoryFromURL) {
      result = result.filter((job) => job.category === categoryFromURL);
    }

    // ********* فلترة title من Category (الإضافة الجديدة) *********
    if (titleFromCategory) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase() === titleFromCategory.toLowerCase()
      );
    }
    // **************************************************************

    // Hero filters
    if (keywordFromHero) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(keywordFromHero.toLowerCase()) ||
          job.company?.toLowerCase().includes(keywordFromHero.toLowerCase())
      );
    }

    if (locationFromHero) {
      result = result.filter((job) =>
        job.location.toLowerCase().includes(locationFromHero.toLowerCase())
      );
    }

    if (filters && Object.keys(filters).length > 0) {
      const keyMap = {
        "Type of Employment": "employmentType",
        Categories: "category",
        Level: "level",
        "Work Location": "workLocation",
      };

      result = result.filter((job) =>
        Object.entries(filters).every(([category, selectedValues]) => {
          if (!selectedValues || selectedValues.length === 0) return true;
          if (category === "Salary Range") return true;
          const jobValue = job[keyMap[category]];
          return selectedValues.includes(jobValue);
        })
      );

      if (filters["Salary Range"]?.length) {
        result = result.filter((job) =>
          filters["Salary Range"].some((range) => {
            const salary = job.salaryRange;
            if (range === "Under 1000") return salary < 1000;
            if (range === "$1000 - $1500")
              return salary >= 1000 && salary <= 1500;
            if (range === "$1500 - $2000")
              return salary >= 1500 && salary <= 2000;
            if (range === "$2000 or above") return salary >= 2000;
            return true;
          })
        );
      }
    }

    if (searchKeyword) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
          job.company?.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    if (searchLocation) {
      result = result.filter((job) =>
        job.location.toLowerCase().includes(searchLocation.toLowerCase())
      );
    }

    setFilteredJobs(result);
    setCurrentPage(1);
  }, [
    jobs,
    filters,
    keywordFromHero,
    locationFromHero,
    categoryFromURL,
    titleFromCategory, // ← مهم!
    searchKeyword,
    searchLocation,
  ]);

  if (loading) return <div className="text-center py-20">Loading...</div>;

  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const handlePageSearch = () => {
    // مجرد تحديث الحالة سيقوم بإعادة فلترة في useEffect
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <HeroSection
        title="Find your"
        subTitle=" dream job"
        image={heroImage}
        parag="Find your next career at companies like HubSpot, Nike, and Dropbox"
            onSearch={() => handlePageSearch()}
    searchKeyword={searchKeyword}
    setSearchKeyword={setSearchKeyword}
    searchLocation={searchLocation}
    setSearchLocation={setSearchLocation}
      />

      <section className="bg-white">
        <div className="container mx-auto py-12 flex flex-col lg:flex-row gap-8 px-4">
          <FilterSidebar
    onFilterChange={(data) => setFilters(data)}
/>

          <div className="w-full">
            {/* زر البحث داخل JobsPage */}

            <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
              <div>
                <h1 className="font-clash text-2xl font-semibold text-gray-800">
                  All Jobs
                </h1>
                <p className="text-sm text-gray-500">
                  Showing {indexOfFirstJob + 1}–
                  {Math.min(indexOfLastJob, filteredJobs.length)} of {filteredJobs.length} results
                </p>
              </div>
            </div>

            <div className="space-y-4 ">
              {currentJobs.length === 0 && <p className="text-link font-bold">No jobs found.</p>}
              {currentJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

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
