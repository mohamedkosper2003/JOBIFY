import { Link, Outlet, useNavigate } from "react-router-dom";
import { FaBriefcase, FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { useEffect, useState } from "react";

function Dashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedout, setIsLoggedout] = useState(false);
  const navigate = useNavigate();
  const userID = localStorage.getItem("userId");

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedout(true);
  };

  useEffect(() => {
    if (isLoggedout) {
      navigate("/");
    //   window.location.reload();
    }
  }, [navigate, isLoggedout]);

  return (
    <div className="flex min-h-[95vh]">
      {/* زر القائمة في الموبايل */}
      <button
        type="button"
        className="fixed top-20 left-3 z-50 lg:hidden bg-indigo-600 text-white px-3 py-2 rounded-lg shadow"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </button>

      {/* القائمة الجانبية */}
      <div
        className={`fixed lg:static top-0 left-0 h-screen lg:h-auto z-40 transition-transform duration-300 ease-in-out
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        bg-indigo-600 text-white w-27 md:w-38 rounded-r-2xl flex flex-col items-center justify-between py-8`}
      >
        {/* زر إغلاق في الموبايل */}
        <button
          className="lg:hidden mb-6 text-white text-xl"
          onClick={() => setIsMenuOpen(false)}
        >
          ✕
        </button>

        {/* روابط القائمة */}
        <ul className="flex flex-col items-start  gap-10">
          <li>
            <Link
              to={`profile/${userID}`}
              className="hover:scale-110 transition-transform duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
            <div className="flex justify-start items-center gap-3">
              <FaUserCircle size={36} />
              <h3 className=" font-bold text-[1rem]">Profile</h3>
              </div>
            </Link>
          </li>
          <li>
            <Link
              to={`job-applied/${userID}`}
              className="hover:scale-110 transition-transform duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
            <div className="flex justify-start items-center gap-4">
              <FaBriefcase size={25} />
              <h3 className=" font-bold text-[1rem]">jobs applied</h3>
              </div>
            </Link>
          </li>
        </ul>

        {/* زر تسجيل الخروج */}
        <button
          onClick={handleLogout}
          className="text-red-300 hover:text-red-500 transition-colors duration-200 mb-4"
        >
          <FiLogOut size={36} />
        </button>
      </div>

      {/* الجزء الرئيسي */}
      <div className="flex-1">
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
