import { useState, useEffect } from "react";
import { TbMapPinSearch, TbWorldSearch } from "react-icons/tb";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import lineHome from "../assets/images/line-home.png";
import patternHero from "../assets/images/Pattern-hero.png";
import personHero from "../assets/images/person-hero.png";

export default function HeroSec() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [locations, setLocations] = useState([]);

  // جلب المواقع من JSON
  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then(res => res.json())
      .then(data => {
        const uniqueLocations = [...new Set(data.map(job => job.location))];
        setLocations(uniqueLocations);
      });
  }, []);

  const handleSearch = () => {
    const query = new URLSearchParams();
    if (keyword) query.append("keyword", keyword);
    if (location) query.append("location", location);
    navigate(`/find-jobs?${query.toString()}`);
  };

  return (
    <section className="bg-bgHome py-15 pb-10">
      <div className="container mx-auto">
        <h1 className="flex flex-col px-5 sm:px-0">
          <span className="md:text-[72px] text-[55px] font-[600] font-[Clash-Display-medium]">
            Discover
          </span>
          <span className="md:text-[72px] text-[55px] font-[600] font-[Clash-Display-medium]">
            more than
          </span>
          <span className="md:text-[72px] text-[55px] font-[600] font-[Clash-Display-medium]" style={{ color: "#26A4FF" }}>
            5000+ Jobs
          </span>
        </h1>
        <img src={lineHome} className="px-5 sm:px-0 md:w-[400px] w-[350px]" alt="Line" />
        <p className="md:w-[450px] sm:w-[70%] w-[100%] h-[64px] sm:ps-0 ps-5 font-[Epilogue] font-[600] opacity-50 text-[20px] sm:text-[20px] text-paragraph py-10">
          Great platform for the job seeker that searching for new career heights and passionate about startups.
        </p>

        {/* Search section */}
        <div className="flex flex-col md:flex-row lg:relative lg:z-100 md:px-0 mx-auto md:mx-0 md:p-0 p-4 ms:mt-10 mt-20 md:justify-around md:items-center bg-white w-[95%] md:w-3xl md:h-[89px] rounded-xl">
          
          {/* Keyword input */}
          <div className="flex items-center pb-4 md:py-0 ">
            <TbWorldSearch className="me-2 text-black text-3xl" />
            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Job title or Company"
              className="text-[1rem] border-1 py-1.5 pr-5 pl-2 rounded border-black text-black w-full font-[Epilogue]"
            />
          </div>

          {/* Location dropdown */}
          <div className="flex items-center w-[250px]">
            <TbMapPinSearch className="me-2 text-black text-3xl" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full py-1 px-3 rounded border border-black  cursor-pointer text-gray-500 font-semibold"
            >
              <option className="cursor-pointer  font-semibold" value="">Location</option>
              {locations.map((loc, i) => (
                <option className="cursor-pointer font-semibold" key={i} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Search button */}
          <div className="pt-5 md:pt-0 flex justify-center items-center md:block">
            <button
              onClick={handleSearch}
              className="btn bg-toggle text-white border-1 border-toggle px-8 text-[1rem] font-[Epilogue]"
            >
              Search my job
            </button>
          </div>
        </div>
      </div>

      {/* Right images */}
      <div className="max-[1275px]:hidden">
        <img src={patternHero} className="absolute z-0 right-[170px] top-10 h-[700px] max-[1808px]:right-[80px]" alt="pattern" />
        <img src={personHero} className="absolute z-0 right-[275px] top-35 h-[600px] max-[1808px]:right-[100px]" alt="person" />
      </div>
    </section>
  );
}

/**      
        <div className="flex flex-col md:flex-row lg:relative lg:z-100 md:px-0 mx-auto md:mx-0 md:p-0 p-4 ms:mt-10 mt-20 md:justify-around md:items-center bg-white w-[95%] md:w-3xl md:h-[89px]  rounded-xl">
          <div className="flex items-center pb-4 md:py-0">
            <TbWorldSearch className="me-2 text-black text-3xl" />
            <input
              type="search"
               value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Job title or Company"
              className="text-[1rem] border-1 py-1.5  pr-5 pl-2 rounded border-black text-black w-full font-[Epilogue]"
            />
          </div>

          <div className="flex items-center">
            <TbMapPinSearch className="me-2  text-black text-3xl" />
            <div class="dropdown dropdown-bottom bg-white w-full ">
              <div
                tabindex="0"
                role="button"
                className="btn bg-white  py-1 px-3 rounded opacity-70 text-start text-black text-[15px] w-full"
              >
                <span className="md:me-20 sm:me-80 me-40 font-[Epilogue] text-[1rem]">
                  Location
                </span>
                <RiArrowDropDownLine size={30} />
              </div>
              <ul
                tabindex="0"
                className="dropdown-content menu rounded-box z-50 w-52 p-2 shadow-sm bg-white text-black "
              >
                <li className="text-[1rem] hover:bg-toggle hover:text-white font-[Epilogue]">
                  <a>Cairo</a>
                </li>
                <li className="text-[1rem] hover:bg-toggle hover:text-white font-[Epilogue]">
                  <a>France</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-5 md:pt-0 flex justify-center items-center md:block">
            <button className="btn bg-toggle text-white border-1 border-toggle px-8 text-[1rem] font-[Epilogue]">
              Search my job
            </button>
          </div>
        </div>
      </div> */