// import { GrLocation } from "react-icons/gr";
// import { IoMdArrowRoundForward } from "react-icons/io";
// import logoCompany from '../assets/images/logo-company.png';
// import { Link } from "react-router-dom";

// export default function LatestJobs() {
//   return (
//     <section className="container mx-auto">
//        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center my-10 px-5 ">
//             <h2 className="sm:text-4xl text-3xl font-bold ">
//               Latest <span style={{ color: "#26A4FF" }}>Jobs open</span>
//             </h2>
//             <Link to="/find-jobs">
//             <h3 className=" flex sm:justify-center sm:items-center text-link mt-5 sm:mt-0 cursor-pointer hover:text-white transition">
//               Show all jobs <IoMdArrowRoundForward className="ms-3 mt-1.5" />
//             </h3>
//             </Link>
//           </div>

//            {/* div parent cards */}
//                 <div className="flex sm:px-0 px-10 justify-around items-center flex-wrap mt-10 ">
//                   {/* card 1*/}
//                   <div className="card  w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//                   <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
//                   <div className="sm:mr-20">
//                     <img src={logoCompany} alt="Logo Company" className="my-2 text-link w-20" />
//                     </div>
//                     <div className="px-5 sm:px-0">
//                     <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//                     <h4 className=" opacity-70 flex items-center font-medium text-[1.1rem]">
//                       Revolut : Madrid , spain
//                       <GrLocation  className="text-link ms-3 font-bold text-xl" />
//                     </h4>
//                     <div className="my-5 mt-4 flex flex-wrap">
//                       <span className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Full Time</span> 
//                       <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">|</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2" style={{backgroundColor:"#4640DE1A"}}>Design</span>
//                     </div>
//                     </div>
//                     </div>
//                   </div>
//                   {/* end card 1 */}

//                              <div className="card  w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//                   <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
//                   <div className="sm:mr-20">
//                     <img src={logoCompany} alt="Logo Company" className="my-2 text-link w-20" />
//                     </div>
//                     <div className="px-5 sm:px-0">
//                     <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//                     <h4 className=" opacity-70 flex items-center font-medium text-[1.1rem]">
//                       Revolut : Madrid , spain
//                       <GrLocation  className="text-link ms-3 font-bold text-xl" />
//                     </h4>
//                     <div className="my-5 mt-4 flex flex-wrap">
//                       <span className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Full Time</span> 
//                       <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">|</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2" style={{backgroundColor:"#4640DE1A"}}>Design</span>
//                     </div>
//                     </div>
//                     </div>
//                   </div>
                  
//                             <div className="card  w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//                   <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
//                   <div className="sm:mr-20">
//                     <img src={logoCompany} alt="Logo Company" className="my-2 text-link w-20" />
//                     </div>
//                     <div className="px-5 sm:px-0">
//                     <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//                     <h4 className=" opacity-70 flex items-center font-medium text-[1.1rem]">
//                       Revolut : Madrid , spain
//                       <GrLocation  className="text-link ms-3 font-bold text-xl" />
//                     </h4>
//                     <div className="my-5 mt-4 flex flex-wrap">
//                       <span className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Full Time</span> 
//                       <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">|</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2" style={{backgroundColor:"#4640DE1A"}}>Design</span>
//                     </div>
//                     </div>
//                     </div>
//                   </div>
                  
//                          <div className="card  w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//                   <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
//                   <div className="sm:mr-20">
//                     <img src={logoCompany} alt="Logo Company" className="my-2 text-link w-20" />
//                     </div>
//                     <div className="px-5 sm:px-0">
//                     <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//                     <h4 className=" opacity-70 flex items-center font-medium text-[1.1rem]">
//                       Revolut : Madrid , spain
//                       <GrLocation  className="text-link ms-3 font-bold text-xl" />
//                     </h4>
//                     <div className="my-5 mt-4 flex flex-wrap">
//                       <span className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Full Time</span> 
//                       <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">|</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2" style={{backgroundColor:"#4640DE1A"}}>Design</span>
//                     </div>
//                     </div>
//                     </div>
//                   </div>
                  
//                              <div className="card  w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//                   <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
//                   <div className="sm:mr-20">
//                     <img src={logoCompany} alt="Logo Company" className="my-2 text-link w-20" />
//                     </div>
//                     <div className="px-5 sm:px-0">
//                     <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//                     <h4 className=" opacity-70 flex items-center font-medium text-[1.1rem]">
//                       Revolut : Madrid , spain
//                       <GrLocation  className="text-link ms-3 font-bold text-xl" />
//                     </h4>
//                     <div className="my-5 mt-4 flex flex-wrap">
//                       <span className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Full Time</span> 
//                       <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">|</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2" style={{backgroundColor:"#4640DE1A"}}>Design</span>
//                     </div>
//                     </div>
//                     </div>
//                   </div>
                  
//                      <div className="card  w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition">
//                   <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
//                   <div className="sm:mr-20">
//                     <img src={logoCompany} alt="Logo Company" className="my-2 text-link w-20" />
//                     </div>
//                     <div className="px-5 sm:px-0">
//                     <h3 className="my-2 text-xl font-bold opacity-70">Email Marketing</h3>
//                     <h4 className=" opacity-70 flex items-center font-medium text-[1.1rem]">
//                       Revolut : Madrid , spain
//                       <GrLocation  className="text-link ms-3 font-bold text-xl" />
//                     </h4>
//                     <div className="my-5 mt-4 flex flex-wrap">
//                       <span className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2" style={{backgroundColor:"#56CDAD1A" , color:"#56CDAD"}}>Full Time</span> 
//                       <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">|</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2" style={{backgroundColor:"#EB85331A" , color:"#FFB836"}}>Marketing</span>
//                       <span className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2" style={{backgroundColor:"#4640DE1A"}}>Design</span>
//                     </div>
//                     </div>
//                     </div>
//                   </div>
//                   </div>
//                   </section>
//   )
// }
import { useEffect, useState } from "react";
import { GrLocation } from "react-icons/gr";
import { IoMdArrowRoundForward } from "react-icons/io";
import logoCompany from "../assets/images/logo-company.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function LatestJobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/jobs") //  غير الرابط حسب مكان الـ json-server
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
          Latest <span style={{ color: "#26A4FF" }}>Jobs open</span>
        </h2>
        <Link to="/find-jobs">
          <h3 className="flex sm:justify-center sm:items-center text-link mt-5 sm:mt-0 cursor-pointer hover:text-white transition">
            Show all jobs <IoMdArrowRoundForward className="ms-3 mt-1.5" />
          </h3>
        </Link>
      </div>

      {/* Parent container for cards */}
      <div className="flex sm:px-0 px-10 justify-around items-center flex-wrap mt-10 ">
        {jobs.map((job) => (
          <div
            key={job.id}
            onClick={() => handleCardClick(job.id)}
            className="card w-150 h-1/4 cursor-pointer bg-white p-0 pl-0 sm:p-2 sm:pl-10 my-5 hover:bg-black text-black hover:text-white transition"
          >
            <div className="flex flex-col sm:flex-row sm:justify-start justify-center items-center">
              <div className="sm:mr-20">
                <img
                  src={job.logo || logoCompany}
                  alt="Company Logo"
                  className="my-2 text-link w-20"
                />
              </div>
              <div className="px-5 sm:px-0">
                <h3 className="my-2 text-xl font-bold opacity-70">
                  {job.title}
                </h3>
                <h4 className="opacity-70 flex items-center font-medium text-[1.1rem]">
                  {job.company} : {job.location}
                  <GrLocation className="text-link ms-3 font-bold text-xl" />
                </h4>

                <div className="my-5 mt-4 flex flex-wrap">
                  <span
                    className="font-bold text-[1rem] p-2 sm:me-0 me-2 rounded-3xl sm:px-4 mt-2"
                    style={{
                      backgroundColor: "#56CDAD1A",
                      color: "#56CDAD",
                    }}
                  >
                    {job.employmentType}
                  </span>

                  <span className="ms-2 me-2 opacity-40 hidden sm:block mt-3">
                    |
                  </span>

                  <span
                    className="font-bold text-[1rem] p-2 rounded-3xl me-3 px-4 mt-2"
                    style={{
                      backgroundColor: "#EB85331A",
                      color: "#FFB836",
                    }}
                  >
                    {job.category}
                  </span>

                  {job.tags?.[0] && (
                    <span
                      className="font-bold text-[1rem] p-2 rounded-3xl px-4 text-link mt-2"
                      style={{ backgroundColor: "#4640DE1A" }}
                    >
                      {job.tags[0]}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
