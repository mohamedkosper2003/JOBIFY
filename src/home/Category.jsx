// import { HiCode } from "react-icons/hi";
// import { IoMdArrowRoundForward } from "react-icons/io";

// export default function Category() {

//   return (
//     <section className="container mx-auto pb-10">
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center my-5 px-5 ">
//         <h2 className="sm:text-4xl text-3xl font-bold ">Explore By <span   style={{ color: "#26A4FF" }}>Category</span></h2>
//         <h3 className=" flex sm:justify-center sm:items-center text-link mt-5 sm:mt-0 cursor-pointer hover:text-white transition">Show all jobs <IoMdArrowRoundForward className="ms-3 mt-1.5" /></h3>
//       </div>
//     {/* div parent cards */}
//       <div className="flex justify-around items-center flex-wrap mt-10 ">  
//       {/* card 1*/}
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl font-bold">Engineering</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         {/* end card 1 */}

//         {/* repeat card */}
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5 ">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl  font-bold">Design</h3>
//             <h4 className="my-2  opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl font-bold">Sales</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl  font-bold">Marketing</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl  font-bold">Finance</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl  font-bold">Front-end</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl font-bold">Technology</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl font-bold">Business</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl font-bold">Human Resource</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5">
//             <HiCode className="my-2 text-link" size={40} />
//             <h3 className="my-2 text-xl font-bold">UI/UX</h3>
//             <h4 className="my-2 opacity-60 flex items-center">500 jobs available <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" /></h4>
//         </div>
//         {/* END repeat cards */}
        
//         </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { HiCode } from "react-icons/hi";
import { IoMdArrowRoundForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export default function Category() {
   const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then(res => res.json())
      .then(data => {
        // تجميع الوظائف حسب العنوان (title)
        const titleCount = {};
        data.forEach(job => {
          if (job.title) {
            titleCount[job.title] = (titleCount[job.title] || 0) + 1;
          }
        });

        // تحويلها إلى مصفوفة
        const jobTitles = Object.entries(titleCount).map(
          ([name, jobCount]) => ({ name, jobCount })
        );

        setCategories(jobTitles);
      })
      .catch(err => console.error("Error fetching jobs:", err));
  }, []);

  const handleCategoryClick = (title) => {
    navigate(`/find-jobs?title=${encodeURIComponent(title)}`);
  };

  return (
    <section className="container mx-auto pb-10">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center my-5 px-5">
        <h2 className="sm:text-4xl text-3xl font-bold">
          Explore By <span style={{ color: "#26A4FF" }}>Category</span>
        </h2>
        <h3
          className="flex sm:justify-center sm:items-center text-link mt-5 sm:mt-0 cursor-pointer hover:text-white transition"
          onClick={() => navigate("/find-jobs")}
        >
          Show all jobs <IoMdArrowRoundForward className="ms-3 mt-1.5" />
        </h3>
      </div>

      {/* Cards */}
      <div className="flex justify-around items-center flex-wrap mt-10">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="card w-70 cursor-pointer bg-white hover:bg-black text-black hover:text-white transition p-5 pl-10 my-5"
            onClick={() => handleCategoryClick(cat.name)}
          >
            <HiCode className="my-2 text-link" size={40} />
            <h3 className="my-2 text-xl font-bold">{cat.name}</h3>
            <h4 className="my-2 opacity-60 flex items-center">
              {cat.jobCount} jobs available
              <IoMdArrowRoundForward className="text-link ms-3 mt-1.5" />
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}
