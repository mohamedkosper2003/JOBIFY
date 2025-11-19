import { useEffect, useState } from "react";

const ApplicationProgress = ({ applied, capacity, jobId }) => {
  const [currentApplied, setCurrentApplied] = useState(applied);
  const percentage = (currentApplied / capacity) * 100;

  // 🔥 listen لـ changes في localStorage لما يحصل submit
  useEffect(() => {
    const handleStorageChange = () => {
      if (jobId) {
        // جلب البيانات الجديدة من الـ API
        const fetchUpdatedJob = async () => {
          try {
            const response = await fetch(`http://localhost:5000/jobs/${jobId}`);
            const data = await response.json();
            setCurrentApplied(data.applied);
          } catch (error) {
            console.error("Error fetching updated job:", error);
          }
        };

        fetchUpdatedJob();
      }
    };

    // listen لـ "storage" event (لما يتغيّر localStorage)
    window.addEventListener("storage", handleStorageChange);

    // ممكن كمان نعمل polling كل 2 ثانية عشان نتأكد
    const interval = setInterval(() => {
      handleStorageChange();
    }, 2000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, [jobId]);

  return (
    <div className="w-full">
      <div className="flex items-center gap-1 mb-2">
        <span className="text-gray-900 font-semibold text-sm">
          {currentApplied} applied
        </span>
        <span className="text-gray-400 text-sm">of {capacity} capacity</span>
      </div>

      {/* Progress Bar -  ديناميكي */}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-teal-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ApplicationProgress;