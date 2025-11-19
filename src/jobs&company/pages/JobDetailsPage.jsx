import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import JobBreadcrumbs from "../components/JobBreadcrumbs";

const JobDetailsPage = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/jobs/${jobId}`);
        const data = await response.json();
        setJob(data);
        
        // Scroll للأعلى
        window.scrollTo(0, 0);
      } catch (error) {
        console.error("Error fetching job details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (jobId) {
      fetchJobDetails();
    }
  }, [jobId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">Job not found</div>
      </div>
    );
  }

  return <JobBreadcrumbs job={job} />;
};

export default JobDetailsPage;