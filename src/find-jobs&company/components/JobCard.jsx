import { Link } from "react-router-dom";

export default function JobCard({ job }) {
    const tagStyles = {
        Technology: "bg-red-100 text-red-600",
        Business: "border border-amber-500 text-amber-600",
        Crypto: "bg-indigo-50 text-indigo-600",
        Education: "bg-blue-100 text-blue-600",
        Communication: "bg-fuchsia-100 text-fuchsia-600",
        Design: "border border-green-500 text-green-600",
        Marketing: "bg-pink-100 text-pink-600",
        Remote: "bg-gray-100 text-gray-600",
        Internship: "bg-teal-100 text-teal-600",
        "Part-Time": "bg-yellow-50 text-yellow-600",
        "Full-Time": "bg-emerald-50 text-emerald-600",
    };

    const colorPalette = [
        "bg-rose-100 text-rose-600",
        "bg-orange-100 text-orange-600",
        "bg-amber-100 text-amber-600",
        "bg-lime-100 text-lime-600",
        "bg-green-100 text-green-600",
        "bg-emerald-100 text-emerald-600",
        "bg-teal-100 text-teal-600",
        "bg-sky-100 text-sky-600",
        "bg-blue-100 text-blue-600",
        "bg-indigo-100 text-indigo-600",
        "bg-purple-100 text-purple-600",
        "bg-pink-100 text-pink-600",
    ];

    const getTagStyle = (tag, index) => {
        // لو التاج موجود في القائمة الأساسية
        if (tagStyles[tag]) return tagStyles[tag];

        // غير كده خدي لون من الباليت حسب ترتيبه
        return colorPalette[index % colorPalette.length];
    };

    return (
        <div className="flex flex-col sm:flex-row justify-between sm:items-center bg-white shadow-sm border p-5 hover:shadow-md transition">
            {/* Left Section */}
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <img src={job.logo} alt={job.company} className="w-10 h-10 rounded-md" />
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">{job.title}</h2>
                    <p className="text-sm text-gray-500">
                        {job.company} • {job.location}
                    </p>

                    {/* Tags */}
                    <div className="mt-2 flex flex-wrap gap-2 items-center">
                        {job.tags.map((tag, index) => (
                            <span
                                key={index}
                                className={`text-xs px-2 py-1 rounded-full font-medium ${getTagStyle(tag, index)}`}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Section */}
            <div className="text-left sm:text-right w-full sm:w-auto">
                <Link to="job-description">
                <button className="w-full btn text-[1rem] bg-indigo-600 text-white px-11 py-2 font-semibold  hover:bg-indigo-700 transition">
                    Apply
                </button>
                </Link>
                <div className="w-full my-2 bg-gray-200 h-1 ">
                    <div
                        className="bg-emerald-400 h-1"
                        style={{ width: `${(job.applied / job.capacity) * 100}%` }}
                    ></div>
                </div>

                <p className="text-xs text-gray-500">
                    {job.applied} applied of {job.capacity} capacity
                </p>
            </div>
        </div>
    );
}
