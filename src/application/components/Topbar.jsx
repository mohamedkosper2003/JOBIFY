import { FaPlus } from "react-icons/fa";
import companyLogo from "../../../public/images2/company-logo.png";

export default function Topbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
         <div className="flex items-center gap-3">
            <img src={companyLogo} alt="Company Logo" className="w-10 h-10" />
            <div>
              <p className="text-gray-500 text-sm">Home/ Company/ Stripe</p>
              <h2 className="text-lg font-semibold text-gray-900">Stripe</h2>
            </div>
          </div>     
      <button className="p-2 px-3 sm:p-2.5 sm:px-3 rounded btn hover:bg-toggle bg-indigo-600 text-white font-bold sm:text-[1rem] flex items-center justify-center gap-3"><FaPlus className="mt-1"/> Post a job</button>
    </div>
  );
}
