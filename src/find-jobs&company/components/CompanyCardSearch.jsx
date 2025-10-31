export default function CompanyCard({ name, jobs, logo }) {
    return (
        <div className="bg-white border border-gray-200 p-6 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            {/* Logo */}
            <div className="w-20 h-20 mb-4">
                <img
                    src={logo}
                    alt={name}
                    className="w-full h-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
            </div>

            {/* Name */}
            <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">{name}</h3>

            {/* Jobs Count */}
            <span className="text-indigo-600 font-medium bg-indigo-50 py-1 px-3 text-sm">
                {jobs} Jobs
            </span>
        </div>
    );
}
