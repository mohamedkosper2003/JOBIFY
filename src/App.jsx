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
import Settings from "../src/application/pages/Settings";
import Help from "../src/application/pages/Help";
// Basem import
import JobBreadcrumbs from "./jobs&company/components/JobBreadcrumbs";
import JobDetailsPage from "./jobs&company/pages/JobDetailsPage";
// Mariam elagami import
import JobsPage from "../src/find-jobs&company/pages/JobsPage";
import CompaniesPage from "../src/find-jobs&company/pages/CompaniesPage";
import Dashboard from "./Dashboard-user/DashboardUser";
import Profile from "./Dashboard-user/ProfileUser";
import CompanyForm from "./find-jobs&company/pages/CompanyForm";
import ResumeCv from "./application/pages/ResumeCv";
import JobApplied from "./Dashboard-user/JobApplied";
import Admin from "./adminDashboard/Admin";
import AllUsers from "./adminDashboard/AllUsers";
import AllCompanies from "./adminDashboard/AllCompanies";
import AllJobs from "./adminDashboard/AllJobs";
import AllApplications from "./adminDashboard/AllApplications";
// Mariam ahmed import


function App() {
  
  const location = useLocation();
  // المسارات اللي مش عايز تظهر فيها الـ Navbar
  const hideNavbarRoutes = [ "/dashboard-company/messages" , "/dashboard-company/company","/dashboard-company/applicants", "/dashboard-company/jobs" , "/dashboard-company/help" , "/dashboard-company/settings", "/dashboard-company/schedule"];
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
        <Route path="job-applied/:userId" element={<JobApplied />} />
        </Route>
        <Route path="/dashboard/admin" element={<Admin />} >
          <Route index  element={<AllUsers />} />
          <Route path="companies" element={<AllCompanies />} />
          <Route path="jobs" element={<AllJobs />} />
          <Route path="applications" element={<AllApplications />} />
        </Route>
    {/* Mahmoud src */}
        <Route path="/dashboard-company/:id" element={<Layout />}>
        <Route index  element={<Company />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="see-applicants" element={<ApplicantDetails />} />
        <Route path="see-applicants/resume" element={<ResumeCv />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="settings" element={<Settings />} />
        <Route path="help" element={<Help />} />
      </Route>
        <Route path="/dashboard-company" element={<CompanyForm />} />
    {/* bassem src */}
        <Route path="/find-jobs/job-description" element={<JobBreadcrumbs />} />
        <Route path="/jobs/:jobId" element={<JobDetailsPage />} />

    {/* mariam elagamii src */}
        <Route path="browse-companies" element=<CompaniesPage /> />
        <Route path="find-jobs" element=<JobsPage /> />
    {/* mariam ahmed import */}
        <Route path="/browse-companies/company-profile/:id" element=<Company /> />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
