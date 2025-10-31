import signupImage from "../assets/images/signup-image.png";
import jobify from "../assets/images/jobify.svg";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

export default function SignUp() {
  const [role, setRole] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    toast.dismiss();
    e.preventDefault();

    if (!role) {
      toast.error("Please select your role Company or job seek ⚠️");
      return;
    }

    if (!userName.trim() || !email.trim() || !password.trim()) {
      toast.error("All fields are required ❗");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format 📧");
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must have ≥ 6 chars, one uppercase, one number, and one symbol 🔐"
      );
      return;
    }

    if (loading) return; // منع الضغط المتكرر
    setLoading(true);

    const toastId = toast.loading("Signing Up... ⏳");

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, userName, email, password }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        toast.update(toastId, {
          render: `Error ${res.status}: ${
            data.message || "Registration failed"
          } ❌`,
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        return;
      }

      if (data.accessToken) {
        localStorage.setItem("token", data.accessToken);

        toast.update(toastId, {
          render: "SignUp Successful 🎉",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });

        navigate("/login");
      } else {
        toast.update(toastId, {
          render: "Registration failed ⚠️",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error(error);
      setLoading(false);

      toast.update(toastId, {
        render: "Server error ❌",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };

  return (
    <section className="container mx-auto ">
      <div className="flex flex-col-reverse sm:flex-row justify-between items-center ">
        <div className="relative px-5">
          <img src={signupImage} alt="signup image" className="bg-link" />
          <img
            src={jobify}
            alt="signup image"
            className="absolute top-5 sm:top-8 left-9 sm:left-12 w-32 sm:w-50 px-5"
          />
        </div>

        <div className="px-5 2xl:ms-60">
          <h2 className="text-2xl 2xl:w-[75%] text-center my-5 font-bold font[Clash-Display-medium]">
            Get more opportunities
          </h2>
          <div className="flex items-center justify-center gap-6 2xl:w-[75%]  my-5 focus:bg-#E9EBFD">
            <div className="flex items-center justify-center gap-6 2xl:w-[75%]  my-5 focus:bg-#E9EBFD">
              <button
                onClick={() => setRole("jobseeker")}
                className={`btn bg-bgHome border-link md:pb-7 pb-2 text-xl text-link font-bold md:p-5 rounded-4xl 
          ${
            role === "jobseeker"
              ? "bg-login text-link scale-105 shadow-md"
              : ""
          }`}
              >
                Job Seeker
              </button>

              <button
                onClick={() => setRole("company")}
                className={`btn bg-bgHome border-link md:pb-7 pb-2 text-xl text-link font-bold md:p-5 rounded-4xl 
          ${
            role === "company" ? "bg-login text-link scale-105 shadow-md" : ""
          }`}
              >
                Company
              </button>
            </div>
          </div>
          {/* sign up Form */}
          <form onSubmit={handleSignUp}>
            <fieldset className="fieldset border-link rounded-box 2xl:w-[75%]  border p-4">
              <legend className="fieldset-legend text-xl">Sign Up</legend>

              <label htmlFor="FullName" className="label text-[1rem] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
                className="input mb-5 bg-link focus:bg-bgHome  w-[100%]"
                id="FullName"
                placeholder="Enter your full name"
              />

              <label htmlFor="Email" className="label text-[1rem] mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input mb-5 bg-link focus:bg-bgHome w-[100%]"
                id="Email"
                placeholder="Enter email address"
              />

              <label htmlFor="Password" className="label text-[1rem] mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input mb-5 bg-link focus:bg-bgHome w-[100%]"
                id="Password"
                placeholder="Enter password"
              />

              <div className="flex items-center">
                <p className="my-5 text-[0.9rem] font-bold opacity-50 me-10">
                  I agree to all the terms and services of the website
                </p>
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn  mt-4 text-[1rem] py-6 border-link hover:bg-link hover:border-white"
              >
                Sign Up
              </button>
            </fieldset>
          </form>

          <p className="my-5 mt-8">
            Already have an account ?{" "}
            <Link className="text-link cursor-pointer font-bold" to="/login">
              Login
            </Link>
          </p>
          <p className=" text-[0.9rem] sm:pb-0 pb-10 2xl:w-[75%]">
            By clicking 'Sign Up', you acknowledge that you have read and accept
            the <span className="text-link">Terms of Service</span> and{" "}
            <span className="text-link">Privacy Policy.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
