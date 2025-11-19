// import { GrLocation } from "react-icons/gr";
// import { HiCode } from "react-icons/hi";
// import { IoMdArrowRoundForward } from "react-icons/io";
// import logoCompany from '../assets/images/logo-company.png';
// import { Link } from "react-router-dom";
// export default function FeaturedJobs() {
//   return (
//     <section className="container mx-auto">
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center my-10 px-5 ">
//         <h2 className="sm:text-4xl text-3xl font-bold ">
//           Featured <span style={{ color: "#26A4FF" }}>Jobs</span>
//         </h2>
//        <Link to="/find-jobs">
//        <h3 className=" flex sm:justify-center sm:items-center text-link mt-5 sm:mt-0 cursor-pointer hover:text-white transition">
//           Show all jobs <IoMdArrowRoundForward className="ms-3 mt-1.5" />
//         </h3>
//       </Link> 
//       </div>
      
//       {/* div parent cards */}
//       <div className="flex justify-around items-center flex-wrap mt-10 ">
//         {/* card 1*/}
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <img src={logoCompany} alt="Logo Company" className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3 font-bold" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         {/* end card 1 */}
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
//         <div className="card  w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//         <div className="flex justify-between items-center ">
//           <HiCode className="my-2 text-link" size={40} />
//         <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">Full Time</button>
//         </div>
//           <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//           <h4 className=" opacity-70 flex items-center">
//             Location : Madrid , spain
//             <GrLocation  className="text-link ms-3" />
//           </h4>
//           <p className=" my-3 opacity-55 line-clamp-2">
//             Revolut is looking for Email Marketing to help team ma Revolut is looking for Email Marketing to help team ma ..
//           </p>
//           <div className="my-5">
//             <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//             <span className="font-bold text-[1rem] p-2 rounded-3xl px-4" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Design</span>
//             <span></span>
//           </div>
//         </div>
        
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import axios from "axios";
import { GrLocation } from "react-icons/gr";
import { IoMdArrowRoundForward } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import logoCompany from "../assets/images/logo-company.png";

export default function FeaturedJobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/jobs") // ← عدّل الرابط حسب سيرفرك
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, []);

const handleCardClick = (jobId) => {
  navigate(`/jobs/${jobId}`);
};

  return (
    <section className="container mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center my-10 px-5 ">
        <h2 className="sm:text-4xl text-3xl font-bold ">
          Featured <span style={{ color: "#26A4FF" }}>Jobs</span>
        </h2>
        <Link to="/find-jobs">
          <h3 className="flex sm:justify-center sm:items-center text-link mt-5 sm:mt-0 cursor-pointer hover:text-white transition">
            Show all jobs <IoMdArrowRoundForward className="ms-3 mt-1.5" />
          </h3>
        </Link>
      </div>

      {/* Jobs Cards */}
      <div className="flex justify-around items-center flex-wrap mt-10">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="card w-70 h-1/4 cursor-pointer bg-white p-5 pl-10 my-5 hover:bg-black text-black hover:text-white transition"
            onClick={()=>handleCardClick(job.id)}
          >
            <div className="flex justify-between items-center">
              {/* لو في لوجو حقيقي */}
              {job.logo ? (
                <img
                  src={job.logo}
                  alt="Company Logo"
                  className="my-2 w-12 h-12 object-contain"
                />
              ) : (
                <img
                  src={logoCompany}
                  alt="Default Logo"
                  className="my-2 w-12 h-12 object-contain"
                />
              )}
              <button className="btn bg-white border-link text-link hover:bg-link hover:text-white">
                {job.employmentType}
              </button>
            </div>

            <h3 className="my-2 text-xl font-bold opacity-70">{job.title}</h3>
            <h4 className="opacity-70 flex items-center">
              Location: {job.location}
              <GrLocation className="text-link ms-3 font-bold" />
            </h4>

            <p className="my-3 opacity-55 line-clamp-2">{job.description}</p>

            <div className="my-5 flex flex-wrap gap-2">
              {job.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="font-bold text-[1rem] p-2 rounded-3xl px-4"
                  style={{
                    backgroundColor:
                      index % 2 === 0 ? "#EB85331A" : "#56CDAD1A",
                    color: index % 2 === 0 ? "#FFB836" : "#56CDAD",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

