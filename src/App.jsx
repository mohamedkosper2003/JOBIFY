import "./App.css";
import "./index.css";
// Kosper import
import Home from "./home/Home";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import { Route, Routes, useLocation } from "react-router-dom";
import Login from "./login/Login";
import SignUp from "./signup/SignUp";
import ScrollToTop from "./ScrollToTop/ScrollToTop";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// Mahmoud import
import Layout from "../src/application/components/Layout";
import Applicants from "../src/application/pages/Applicants";
import ApplicantDetails from "../src/application/pages/ApplicantDetails";
import Company from "../src/application/pages/Company";
import Jobs from "../src/application/pages/Jobs";
import Schedule from "../src/application/pages/Schedule";
import Settings from "../src/application/pages/Settings";
import Help from "../src/application/pages/Help";
// Basem import
import JobBreadcrumbs from "./jobs&company/components/JobBreadcrumbs";
// Mariam elagami import
import JobsPage from "../src/find-jobs&company/pages/JobsPage";
import CompaniesPage from "../src/find-jobs&company/pages/CompaniesPage";
import Dashboard from "./Dashboard-user/DashboardUser";
import Profile from "./Dashboard-user/ProfileUser";
// Mariam ahmed import


function App() {
  
  const location = useLocation();
  // المسارات اللي مش عايز تظهر فيها الـ Navbar
  const hideNavbarRoutes = ["/dashboard-company" ,"/dashboard-company/messages" , "/dashboard-company/company","/dashboard-company/applicants", "/dashboard-company/jobs" , "/dashboard-company/help" , "/dashboard-company/settings", "/dashboard-company/schedule"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);
  return (
    <>  
    {/* kosper src */}
    <ScrollToTop />
        <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        toastStyle={{
          fontSize: "1.3rem",
          padding: "1rem 1.5rem",
          borderRadius: "12px",
          direction: "ltr",
        }}/>
 
        {!shouldHideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard-user" element={<Dashboard />} >
        <Route path="profile/:userId" element={<Profile />} />
        </Route>
    {/* Mahmoud src */}
        <Route path="/dashboard-company" element={<Layout />}>
        <Route index  element={<Company />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="see-applicants" element={<ApplicantDetails />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="settings" element={<Settings />} />
        <Route path="help" element={<Help />} />
      </Route>

    {/* bassem src */}
        <Route path="/find-jobs/job-description" element={<JobBreadcrumbs />} />

    {/* mariam elagamii src */}
        <Route path="browse-companies" element=<CompaniesPage /> />
        <Route path="find-jobs" element=<JobsPage /> />
    {/* mariam ahmed import */}
        <Route path="/browse-companies/company-profile" element=<Company /> />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
