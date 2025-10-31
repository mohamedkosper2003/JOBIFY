export default function Pagination({ totalPages, currentPage, onPageChange }) {
    return (
        <div className="flex justify-center mt-8 space-x-2">
            {/* Previous Button */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded-md text-gray-700 font-semibold ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100 cursor-pointer"
                    }`}
            >
               <span className="font-bold">{"<"}</span>
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                    key={n}
                    onClick={() => onPageChange(n)}
                    className={`px-3 py-1 rounded-md font-semibold cursor-pointer  ${n === currentPage
                        ? "bg-indigo-600 text-white border border-indigo-600"
                        : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    {n}
                </button>
            ))}

            {/* Next Button */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded-md text-gray-700 font-semibold ${currentPage === totalPages
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-gray-100 cursor-pointer"
                    }`}
            >
            <span className="font-bold">{">"}</span> 
            </button>
        </div>
    );
}
