import axios from "axios";
import { useEffect, useState } from "react";

const CompanyInfoSection = () => {
  const [companyDetails , setCompanyDetails] = useState([]);
  const companyId = localStorage.getItem("companyId")
  useEffect(()=>{
    axios.get(`http://localhost:5000/companies/${companyId}`)
    .then((res)=>{setCompanyDetails(res.data)})
  },[companyId])

  console.log("companyDetails",companyDetails)

  return (
    <div className="bg-white">
      {/* Horizontal Line Separator */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-t border-gray-200" />
      </div>

      {/* Company Info Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Side - Company Info */}
          <div>
            {/* Company Logo and Name */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-indigo-600 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-link font-bold text-xl"><img src={companyDetails.logo} alt="Logo" /></span>
              </div>
              <div>
                <h2 className="font-sans font-semibold text-xl text-gray-900">
                  {companyDetails.name}
                </h2>
                <a
                  href="#"
                  className="text-blue-600 text-[1rem] hover:underline inline-flex items-center gap-1"
                >
                  Read more about {companyDetails.name}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 12L10 8L6 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Company Description */}
            <p className="text-gray-600 text-sm leading-relaxed  text-[1rem] ">
           {companyDetails.description}
            </p>
          </div>

          {/* Right Side - Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Top Left Image - Larger */}
            <div className="col-span-1 row-span-2 sm:h-85 ">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=500&fit=crop"
                alt="Office environment"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Top Right Image */}
            <div className="col-span-1 sm:h-40 ">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=240&fit=crop"
                alt="Team collaboration"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Bottom Right Image */}
            <div className="col-span-1 sm:h-40 ">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=240&fit=crop"
                alt="Work environment"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfoSection;