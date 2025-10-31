import { useRef, useState, useEffect } from "react";
import CompanyCardSearch from "./CompanyCardSearch";
import { companies } from "../data/companies";

// React Icons
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { LuPencilRuler, LuCog } from "react-icons/lu";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { TbSpeakerphone, TbDeviceDesktop } from "react-icons/tb";
import { BsBriefcase } from "react-icons/bs";
import { PiUsersThreeLight, PiChartBarLight } from "react-icons/pi";
import { Link } from "react-router-dom";

export default function CompaniesGrid() {
    const scrollRef = useRef(null);
    const [activeCategory, setActiveCategory] = useState("Design");
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const categories = [
        { name: "Design", icon: <LuPencilRuler size={32} /> },
        { name: "Sales", icon: <RiMoneyDollarCircleLine size={32} /> },
        { name: "Marketing", icon: <TbSpeakerphone size={32} /> },
        { name: "Business", icon: <BsBriefcase size={32} /> },
        { name: "HR", icon: <PiUsersThreeLight size={32} /> },
        { name: "Finance", icon: <PiChartBarLight size={32} /> },
        { name: "Engineering", icon: <LuCog size={32} /> },
        { name: "Technology", icon: <TbDeviceDesktop size={32} /> },
    ];

    // Filtering based on active category
    const filteredCompanies = companies.filter((c) =>
        c.tags.includes(activeCategory)
    );

    // Handle scroll
    const scroll = (direction) => {
        const scrollAmount = 300;
        if (!scrollRef.current) return;

        if (direction === "left") {
            scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    // Detect scroll position for hiding arrows
    const handleScroll = () => {
        if (!scrollRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    };

    useEffect(() => {
        handleScroll();
        const currentRef = scrollRef.current;
        currentRef.addEventListener("scroll", handleScroll);
        return () => currentRef.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className="py-12 px-6 bg-gray-50 2xl:[clip-path:polygon(136px_0,100%_0,100%_100%,0_100%,0_136px)]">
            <div className="container mx-auto">
                {/* Section Title */}
                <h1 className="my-8 font-clash text-2xl font-semibold text-gray-800">
                    Companies by Category
                </h1>

                {/* Category Slider */}
                <div className="relative w-full">
                    {/* Left Arrow */}
                    {canScrollLeft && (
                        <button
                            onClick={() => scroll("left")}
                            className="absolute left-0 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-2 z-10 shadow-md hover:bg-indigo-700"
                        >
                            <FiChevronLeft size={20} />
                        </button>
                    )}

                    {/* Scrollable Categories */}
                    <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat.name}
                                onClick={() => setActiveCategory(cat.name)}
                                className={`min-w-[200px] h-[150px] flex flex-col p-8 font-semibold items-start justify-between font-clash text-lg shadow-sm transition-all duration-300 ${activeCategory === cat.name
                                    ? "bg-indigo-600 text-white"
                                    : "bg-white text-black hover:bg-indigo-100"
                                    }`}
                            >
                                {cat.icon}
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Right Arrow */}
                    {canScrollRight && (
                        <button
                            onClick={() => scroll("right")}
                            className="absolute right-0 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-2 z-10 shadow-md hover:bg-indigo-700"
                        >
                            <FiChevronRight size={20} />
                        </button>
                    )}
                </div>

                {/* Results Header */}
            <Link to="company-profile">

                <div className="flex flex-row justify-start items-center mt-12">
                    <div className="bg-white rounded-full p-2 flex items-center justify-center shadow-sm">
                        <LuPencilRuler className="text-indigo-600 w-4 h-4" />
                    </div>
                    <h1 className="ml-3 font-clash text-xl font-semibold text-gray-800">
                        {filteredCompanies.length} Results
                    </h1>
                </div>

                {/* Companies Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {filteredCompanies.slice(0, 8).map((company) => (
                        <CompanyCardSearch key={company.id} {...company} />
                    ))}
                </div>
</Link>
                {/* View More */}
                <div className="mt-8 text-indigo-600 font-semibold cursor-pointer hover:underline">
                    View more {activeCategory} companies →
                </div>
            </div>
        </section>
    );
}
