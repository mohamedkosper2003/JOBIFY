import { useState } from "react";
import { FaBriefcase, FaBuilding, FaUsers } from "react-icons/fa";
import { FaBusinessTime } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";

export default function Admin() {
        const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
     <section className="bg-bgHome  pt-3">
      <div className="container mx-auto">
    <h1 className="text-center font-semibold text-link text-3xl pb-2 shadow-indigo-500 shadow-xl border-none "> <span className="max-sm:hidden">Welcome to the</span> Admin Dashboard </h1>
    {/* container left and right  parts */}
    <div className="flex justify-start align-center">
    {/* Dashboard Admin left part */}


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
        className={`fixed lg:static top-0 left-0  lg:h-auto z-40 transition-transform duration-300 ease-in-out
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        bg-indigo-600 text-white w-50 max-lg:mt-20 md:w-45 rounded-r-2xl flex flex-col items-center justify-between py-8`}
      >
        {/* زر إغلاق في الموبايل */}
        <button
          className="lg:hidden mb-6 text-white text-xl ml-25"
          onClick={() => setIsMenuOpen(false)}
        >
          ✕
        </button>

        {/* روابط القائمة */}
        <ul className="flex flex-col items-start  gap-10">
          <li>
            <Link
            to={`/dashboard/admin`}
              className="hover:scale-110 transition-transform duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
            <div className="flex justify-start items-center gap-3 my-2">
              <FaUsers size={36} />
              <h3 className=" font-bold text-[1rem]">Users</h3>
              </div>
            </Link>
          </li>
          <li>
            <Link
            to={`companies`}
              className="hover:scale-110 transition-transform duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
            <div className="flex justify-start items-center gap-4">
              <FaBuilding size={30} />
              <h3 className=" font-bold text-[1rem]">Companies</h3>
              </div>
            </Link>
          </li>
          <li>
            <Link
            to={`jobs`}
              className="hover:scale-110 transition-transform duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
            <div className="flex justify-start items-center gap-4 my-2">
              <FaBriefcase size={30} />
              <h3 className=" font-bold text-[1rem]">Jobs</h3>
              </div>
            </Link>
          </li>
          <li>
            <Link
            to={`applications`}
              className="hover:scale-110 transition-transform duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
            <div className="flex justify-start items-center gap-4">
              <FaBusinessTime size={36} />
              <h3 className=" font-bold text-[1rem]">Applications</h3>
              </div>
            </Link>
          </li>
        </ul>
      </div>

      {/* الجزء الرئيسي */}
      <div className="flex-1">
        <main>
          <Outlet />
        </main>
      </div>
    </div>

</div>
      </div>
    </section>
  )
}
