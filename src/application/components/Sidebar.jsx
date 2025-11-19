import { Link, NavLink, useParams } from "react-router-dom";
import {Building2,Users,Briefcase,Calendar,Settings,HelpCircle,} from "lucide-react";
import logo from '../../assets/images/jobify.svg';
import team1 from '../../../public/images2/team-1.png'
import { useEffect, useState } from "react";
import axios from "axios";

export default function Sidebar() {
  
  const [companyProfile , setCompanyProfile] = useState([]);
  const params = useParams();
  
  const email = localStorage.getItem("email");

     useEffect(() => {
    axios
      .get(`http://localhost:5000/companies/${params.id}`) 
      .then((res) => setCompanyProfile(res.data))
      .catch((err) => console.log(err));
  }, [params.id]);
  
const items = [
  { to: `/dashboard-company/${companyProfile.id}`, icon: <Building2 size={20} />, label: "Company Profile" },
  { to: "applicants", icon: <Users size={20} />, label: "All Applicants" },
  { to: "jobs", icon: <Briefcase size={20} />, label: "Job Listing" },
];
  return (
    <aside className="flex flex-col justify-between h-screen sm:w-[272px] w-[75px] border-r border-gray-200 bg-white">
      <div>
        <div className="flex items-center gap-2 px-2 sm:px-6 py-6 border-b border-gray-100">
          <Link to="/"><img src={logo} className="w-30" alt='Logo' width={500} height={500}></img></Link>

        </div>
        <nav className="flex flex-col gap-1 mt-4 px-2">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === `/dashboard-company/${companyProfile}`}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-4 py-2 text-sm transition-colors 
                 ${isActive
                  ? "bg-indigo-50 text-indigo-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              {it.icon}
              <span className="hidden sm:block">{it.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 px-6 text-xs text-gray-400 font-semibold hidden sm:block">SETTINGS</div>
        <nav className="flex flex-col gap-1 px-2 mt-2">
          <NavLink
            to="settings"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-2 text-sm transition-colors 
               ${isActive
                ? "bg-indigo-50 text-indigo-600 font-medium"
                : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <Settings size={20} />
            <span className="hidden sm:block">Settings</span>
          </NavLink>

          <NavLink
            to="help"
            className="flex items-center gap-3 rounded-md px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
          >
            <HelpCircle size={20} />
            <span className="hidden sm:block">Help Center</span>
          </NavLink>
        </nav>
      </div>

      <div className="flex items-center gap-3 px-6 py-4 border-t border-gray-200">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
          <img src={team1} alt="avatar" className="rounded-4xl" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-link">{email}</span>
          {/* <span className="text-xs text-gray-500 font-semibold">{userName}</span> */}
        </div>
      </div>
    </aside>
  );
}
