import {toast} from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/login`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Login Successful! Welcome Back.");
        localStorage.setItem("token", data.token);
        navigate("/welcome");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("login error", error);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  const foregetpass = (e) => {
    e.preventDefault();
    navigate("/forgetpass");
  };

  return (
    <div className="min-h-screen bg-[#080d18] flex justify-center items-center px-4 py-10">

      <div className="w-full max-w-6xl min-h-[650px] grid md:grid-cols-2 rounded-2xl overflow-hidden border border-[#493b2b] shadow-2xl">

        {/* LEFT SECTION */}

        <div className="bg-gradient-to-br from-[#111923] to-[#0b1918] p-10 md:p-12">

          <div className="flex items-center gap-3 mb-16">
            <div className="w-11 h-11 rounded-full border border-[#d69b36] flex items-center justify-center text-[#d69b36] text-2xl">
              ✦
            </div>

            <h2 className="text-xl font-bold tracking-wide text-[#e6aa43]">
              ROYAL BITES
            </h2>
          </div>

          <p className="text-[#e6aa43] tracking-[0.35em] text-sm mb-5">
            WELCOME BACK
          </p>

          <h1 className="text-5xl italic font-serif text-white mb-7">
            Royal Bites
          </h1>

          <p className="text-blue-200/80 leading-7 text-sm md:text-base max-w-md">
            Welcome back to Royal Bites. Sign in to continue
            your journey and discover delicious moments,
            unforgettable flavours and exclusive dining
            experiences.
          </p>

          <div className="w-16 h-[2px] bg-[#d69b36] mt-8 mb-12"></div>

          <div className="space-y-5">

            {[
              "Exclusive dining experiences",
              "Discover our special dishes",
              "Enjoy delicious moments",
              "Be a part of Royal Bites",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">

                <div className="w-6 h-6 rounded-full border border-[#d69b36] flex items-center justify-center text-[#d69b36] text-sm">
                  ✓
                </div>

                <p className="text-white text-sm">
                  {item}
                </p>

              </div>
            ))}

          </div>

          <p className="text-gray-500 text-xs mt-16">
            © 2026 Royal Bites. All rights reserved.
          </p>

        </div>


        {/* RIGHT SECTION - LOGIN FORM */}

        <div className="bg-[#111827] p-8 md:p-12 flex flex-col justify-center">

          <p className="text-[#e6aa43] tracking-[0.3em] text-xs mb-3">
            MEMBER LOGIN
          </p>

          <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
            Welcome Back
          </h2>

          <p className="text-blue-200/70 text-sm mb-12">
            Not a member yet?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-[#e6aa43] cursor-pointer hover:underline"
            >
              Create an account
            </span>
          </p>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="mb-7">

              <label className="block text-blue-200/80 text-xs tracking-widest mb-3">
                EMAIL ADDRESS
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent border border-slate-600 rounded-lg px-4 py-4 text-white placeholder:text-slate-500 outline-none focus:border-[#d69b36] transition"
              />

            </div>


            {/* PASSWORD */}

            <div className="mb-4">

              <label className="block text-blue-200/80 text-xs tracking-widest mb-3">
                PASSWORD
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border border-slate-600 rounded-lg px-4 py-4 text-white placeholder:text-slate-500 outline-none focus:border-[#d69b36] transition"
              />

            </div>


            {/* FORGOT PASSWORD */}

            <div className="flex justify-end mb-10">

              <button
                type="button"
                onClick={foregetpass}
                className="text-[#e6aa43] text-sm hover:underline"
              >
                Forgot Password?
              </button>

            </div>


            {/* LOGIN BUTTON */}

            <button
              onClick={() => navigate("/welcome")}
              className="w-full bg-gradient-to-r from-[#bd8731] to-[#e8b956] text-[#10131b] font-bold tracking-widest py-4 rounded-lg hover:brightness-110 transition duration-300"
            >
              LOGIN TO YOUR ACCOUNT
            </button>

          </form>

          <div className="flex items-center gap-4 my-9">

            <div className="flex-1 h-px bg-slate-700"></div>

            <span className="text-slate-500 text-xs">
              ROYAL BITES
            </span>

            <div className="flex-1 h-px bg-slate-700"></div>

          </div>

          <p className="text-center text-slate-500 text-xs">
            Experience the taste of luxury.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
