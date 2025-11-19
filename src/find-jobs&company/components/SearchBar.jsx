import { FiSearch, FiMapPin } from "react-icons/fi";

const SearchBar = ({ onSearch  ,searchKeyword ,setSearchKeyword , searchLocation ,setSearchLocation }) => {


    return (
        <>
            <div className="bg-white shadow-md py-6 px-6 sm:px-8 md:px-10 w-full mx-auto flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">

                <div className="flex items-center flex-1 md:pr-4  md:border-b-0 md:border-r-2 border-gray-200 pb-2 md:pb-0">
                    <FiSearch className="text-gray-700 text-xl mr-2 shrink-0" />
                    <input
                        type="text"
                        placeholder="Company name or keyword"
                        className="w-full outline-none text-gray-700 placeholder-gray-400 border-b-2 py-2 border-gray-200"
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                    />
                </div>

                <div className="flex items-center flex-1 md:px-4 md:border-b-0 border-gray-200 pb-2 md:pb-0">
                    <FiMapPin className="text-gray-700 text-xl mr-2 shrink-0" />
                    <input
                        type="text"
                        placeholder="Location"
                        className="w-full outline-none text-gray-700 placeholder-gray-400 border-b-2 py-2 border-gray-200"
                                  value={searchLocation}
                            onChange={(e) => setSearchLocation(e.target.value)}
                    />
                </div>

                <button
                      onClick={() => onSearch(searchKeyword, searchLocation)}
                    className="bg-indigo-600 rounded btn hover:bg-indigo-700 text-white text-[1rem] font-medium w-full md:w-auto px-6 py-2 transition"
                >
                    Search
                </button>
            </div>

            <p className="text-gray-400 text-sm sm:text-base mt-3 text-left">
                Popular: <span className="text-gray-500">UI Designer, UX Researcher, Android, Admin</span>
            </p>
        </>
    );
};

export default SearchBar;
