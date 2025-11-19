import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/jobify.svg';
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
// import axios from 'axios';
export default function Navbar() {
const [toggle, setToggle] = useState(false);
const [isLogin, setIsLogin] = useState(false);
const [roleUser, setRoleUser] = useState(null);

const navigate = useNavigate();

useEffect(() => {
  const checkLogin = () => {
    const token = localStorage.getItem("token");
    setIsLogin(!!token);
  };

  checkLogin();
  window.addEventListener("storage", checkLogin);

  return () => window.removeEventListener("storage", checkLogin);
}, []);

useEffect(() => {
  const userEmail = localStorage.getItem("email");
  if (!userEmail) {
    setRoleUser(null);
    return;
  }

  const fetchUserRole = async () => {
    try {
      const res = await fetch("http://localhost:5000/users");
      const data = await res.json();
      const currentUser = data.find(
        (u) => u.email.trim().toLowerCase() === userEmail.trim().toLowerCase()
      );
      setRoleUser(currentUser || null);
    } catch (err) {
      console.error("Error fetching user role:", err);
    }
  };

  fetchUserRole();
}, [localStorage.getItem("email")]); //  التحديث عند تغير الإيميل

//  عند الضغط على زرار بروفايل
const handleProfileClick = async () => {
  if (!roleUser || !roleUser.role) {
    toast.warning("Loading your profile info, please wait...");
    return;
  }

  const role = roleUser.role.toLowerCase().trim();

  if (role === "company") {
    const companyId = localStorage.getItem("companyId");
      console.log("new companyId" , companyId)
    if (companyId && companyId !== null) {
      try {
        const res = await fetch(`http://localhost:5000/companies/${companyId}`);
        if (res.ok) {
          const company = await res.json();
          if (company && company.id) {
            // الشركة موجودة
            navigate(`/dashboard-company/${companyId}`);
          } else {
            // الشركة مش مكتملة، نروح للفورم
            navigate("/dashboard-company");
          }
        } else {
          // خطأ في جلب البيانات، نروح للفورم
          navigate("/dashboard-company");
        }
      } catch (err) {
        console.error(err);
        navigate("/dashboard-company");
      }
    } else {
      // مفيش companyId، نروح للفورم
      navigate("/dashboard-company");
    }
  } else if (role === "jobseeker") {
    const userId = localStorage.getItem("userId");
    navigate(`/dashboard-user/profile/${userId}`);
  } else if(role === "admin"){
    navigate("/dashboard/admin")
  }
  else {
    toast.warning("User role not detected or not exist⚠️");
  }
};


const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("email");
  localStorage.removeItem("userId");
  localStorage.removeItem("companyId");

  toast.info("Logged out 👋");
  setIsLogin(false);
  setRoleUser(null);
  navigate("/login");
};





  return (
    <nav className='relative z-100 bg-bgHome'>
    {/* left part */}
    <div className="container mx-auto flex justify-between items-center px-5 sm:px-0  py-4 bg-bgHome ">
        <div className='flex justify-around items-center gap-8'>
       <Link to="/"><img src={logo} className="w-30" alt='Logo' width={500} height={500}></img></Link> 
        <ul className='hidden sm:flex'>
   <li><Link to="/find-jobs" className="text-white font-bold me-5 text-[1rem] hover:text-toggle">Find Jobs</Link></li>
    <li><Link to="/browse-companies" className="text-white font-bold text-[1rem] hover:text-toggle">Browse Companies</Link></li>
        </ul>
        </div>
    {/* right part */}
        <div>
        {!isLogin ?
            <ul className='hidden sm:flex sm:items-center'>
                <li><Link to="/login" className="text-link font-bold me-5 text-[1rem] p-3 text-center hover:text-toggle">Login</Link></li> 
                <span className='text-gray-400 me-5 p-3'>|</span>
                <li><Link to="/signup" className="btn text-white bg-link font-bold text-[0.9rem] p-3 text-center hover:bg-toggle"> Sign Up</Link></li> 
            </ul>   
            :
            <ul className='hidden sm:flex sm:items-center'>
                <li><a className="btn bg-transparent  text-link font-bold me-5 text-[1rem] p-3 text-center hover:text-toggle" onClick={() => { handleProfileClick() }}>Profile</a></li> 
                <span className='text-gray-400 me-5 p-3'>|</span>
                <li><button className="btn text-white bg-link font-bold text-[0.9rem] p-3 text-center hover:bg-toggle" onClick={handleLogout}> Logout </button></li> 
            </ul> 
        }
            <button  className='btn sm:hidden rounded-xl border-1 border-toggle p-2' onClick={()=>setToggle(!toggle)}>
            <HiOutlineMenuAlt2 className='text-toggle' size={33}/></button>
        </div>
     </div>
    {/* responsive for (phone) */}
   <ul className={`bg-bgHome rounded-box absolute top-full left-0 z-100  flex-col mt-1 sm:hidden w-full transition-all duration-1000 ease-in-out overflow-hidden 
   ${toggle? "max-h-[300px] opacity-100 translate-y-0" : "max-h-0 opacity-0 translate-y-5"}`} >
   <div className=' flex-col justify-around items-center mt-2'>
    <li className='py-3'><Link to="/find-jobs" className="text-white font-bold me-5 text-[1rem] p-3 hover:text-toggle" onClick={()=>{setToggle(false)}}> Find Jobs</Link></li>
    <li className='py-3'><Link to="/browse-companies" className="text-white font-bold text-[1rem] p-3 hover:text-toggle" onClick={()=>{setToggle(false)}}>Browse Companies</Link></li>
    </div>
    <div className='flex justify-center items-center py-3'>
        {!isLogin ?
            <ul className='sm:hidden flex items-center'>
                <li><Link to="/login" className="text-link font-bold me-5 text-[1rem] p-3 text-center hover:text-toggle"  onClick={()=>{setToggle(false)}}>Login</Link></li> 
                <span className='text-gray-400 me-5 p-3'>|</span>
                <li><Link to="/signup" className="btn text-white bg-link font-bold text-[0.9rem] p-3 text-center hover:bg-toggle"  onClick={()=>{setToggle(false)}}> Sign Up</Link></li> 
            </ul>   
            :
            <ul className='sm:hidden flex items-center'>
                <li><a className="text-link font-bold me-5 text-[1rem] p-3 text-center hover:text-toggle " onClick={() => { handleProfileClick(); setToggle(false); }}>Profile</a></li> 
                <span className='text-gray-400 me-5 p-3'>|</span>
                <li><button className="btn text-white bg-link font-bold text-[0.9rem] p-3 text-center hover:bg-toggle" onClick={handleLogout}> Logout </button></li> 
            </ul> 
        }
    </div>
        </ul>
    </nav>
  )
}
