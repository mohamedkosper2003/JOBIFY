import signupImage from "../assets/images/signup-image.png";
import jobify from "../assets/images/jobify.svg";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    toast.dismiss();
    e.preventDefault();

    if (!email || !password) {
      toast.error("Email and password are required ❗");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format 📧");
      return;
    }

    if (loading) return;
    setLoading(true);

    const toastId = toast.loading("Logging in... ⏳");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok && data.accessToken) {
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("email", email);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("email", data.user.email);

      //  الخطوة المهمة: جلب role من users
      const usersRes = await fetch("http://localhost:5000/users");
      const users = await usersRes.json();

      const currentUser = users.find((u) => u.email === email);
      if (currentUser) {
        localStorage.setItem("role", currentUser.role.toLowerCase().trim());
      }
        window.dispatchEvent(new Event("storage"));  // عملتها عشان تحدث الصفحه بحيث زرار بروفايل و تسجيل خروج يظهروا بعد تسجيل دخول بدون عمل ريندر
        toast.update(toastId, {
          render: "Login successful ✅",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });

        navigate("/");
      } else {
        toast.update(toastId, {
          render: "Incorrect email or password ⚠️",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      toast.update(toastId, {
        render: "Server error ❌",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };

//  const handleDeleteAllUsers = async () => {
//   try {
//     const res = await fetch("http://localhost:5000/users");
//     const users = await res.json();

//     // امسح كل المستخدمين واحد واحد
//     for (const user of users) {
//       await fetch(`http://localhost:5000/users/${user.id}`, {
//         method: "DELETE",
//       });
//     }

//     console.log("✅ All users deleted successfully!");
//     alert("✅ All users deleted successfully!");
//   } catch (error) {
//     console.error("❌ Error deleting users:", error);
//     alert("❌ Error deleting users");
//   }
// }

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
          {/* Login Form*/}
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset border-link rounded-box 2xl:w-[75%]  border p-4">
              <legend className="fieldset-legend text-xl">Login</legend>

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
                Login
              </button>
              {/* <button
                onClick={handleDeleteAllUsers}
                className="btn  mt-4 text-[1rem] py-6 border-link hover:bg-link hover:border-white"
              >
                clear
              </button> */}
            </fieldset>
          </form>

          <p className="my-5 mt-8">
            Don’t have an account ?{" "}
            <Link className="text-link cursor-pointer font-bold" to="/signup">
              SignUp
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
