import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { FiChevronDown, FiChevronUp, FiFilter } from "react-icons/fi";

const filters = {
    "Type of Employment": [
        "Full-time (3)",
        "Part-Time (5)",
        "Remote (2)",
        "Internship (24)",
        "Contract (3)",
    ],
    Categories: [
        "Design (24)",
        "Sales (3)",
        "Marketing (3)",
        "Business (3)",
        "Human Resource (6)",
        "Finance (4)",
        "Engineering (4)",
        "Technology (5)",
    ],
    "Job Level": [
        "Entry Level (57)",
        "Mid Level (3)",
        "Senior Level (5)",
        "Director (12)",
        "VP or Above (8)",
    ],
    "Salary Range": [
        "$700 - $1000 (4)",
        "$1000 - $1500 (6)",
        "$1500 - $2000 (10)",
        "$3000 or above (4)",
    ],
};

export default function FilterSidebar() {
    const [selected, setSelected] = useState({});
    const [openSections, setOpenSections] = useState({
        "Type of Employment": true,
        Categories: true,
        "Job Level": true,
        "Salary Range": true,
    });
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const toggleSelect = (category, option) => {
        setSelected((prev) => ({
            ...prev,
            [category]: prev[category]?.includes(option)
                ? prev[category].filter((item) => item !== option)
                : [...(prev[category] || []), option],
        }));
    };

    const toggleSection = (category) => {
        setOpenSections((prev) => ({
            ...prev,
            [category]: !prev[category],
        }));
    };

    return (
        <>
            {/* Mobile Filter Button */}
            <div className="lg:hidden flex justify-end mb-4">
                <button
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                    <FiFilter size={18} />
                    Filters
                </button>
            </div>

            {/* Sidebar */}
            <div
                className={`fixed lg:static top-0 left-0 h-full lg:h-auto w-72 lg:w-64 bg-white shadow-lg lg:shadow-none z-50 transform transition-transform duration-300 ease-in-out 
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
            >
                <div className="p-6 overflow-y-auto h-full lg:h-auto">
                    {/* Close button for mobile */}
                    <div className="lg:hidden flex justify-end mb-4">
                        <button
                            onClick={() => setIsMobileOpen(false)}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>
                    </div>

                    {Object.entries(filters).map(([category, options]) => {
                        const isOpen = openSections[category];
                        return (
                            <div key={category} className="mb-5 border-b pb-3">
                                {/* Header */}
                                <button
                                    onClick={() => toggleSection(category)}
                                    className="flex justify-between items-center w-full text-left font-semibold text-gray-800 mb-2 hover:text-indigo-600"
                                >
                                    {category}
                                    {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                                </button>

                                {/* Options */}
                                <div
                                    className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="space-y-3 pl-1">
                                        {options.map((option) => (
                                            <label
                                                key={option}
                                                className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-gray-900"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selected[category]?.includes(option) || false}
                                                    onChange={() => toggleSelect(category, option)}
                                                    className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-indigo-600 checked:border-indigo-600 relative"
                                                />
                                                <FaCheck
                                                    className={`absolute text-white text-xs pointer-events-none ${selected[category]?.includes(option)
                                                        ? "opacity-100 ml-[5px]"
                                                        : "opacity-0"
                                                        }`}
                                                />
                                                {option}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Overlay for mobile */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-30 lg:hidden z-40"
                    onClick={() => setIsMobileOpen(false)}
                ></div>
            )}
        </>
    );
}
