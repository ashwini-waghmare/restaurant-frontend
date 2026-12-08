import {toast} from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long!");
      return;
    }

    if (!agreeTerms) {
      toast.error("Please accept Terms & Conditions!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/signup`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Signup Successful!");
        setShowOTP(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("signup error", error);
      toast.error("Something went wrong. please try again later");
    } finally {
      setLoading(false);
    }
  };

  const foregetpass = (e) => {
    e.preventDefault();
    navigate("/forgetpass");
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/verify-signup-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Email Verified Successfully!");
        navigate("/welcome");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-[#101827] border border-[#344052] text-white placeholder-gray-500 rounded-lg px-4 py-3 mt-2 outline-none focus:border-[#d4a04d] focus:ring-1 focus:ring-[#d4a04d] transition";

  const labelStyle =
    "text-xs font-semibold tracking-widest text-gray-400 uppercase";

  const goldButton =
    "w-full bg-gradient-to-r from-[#b88635] to-[#e6b85c] hover:from-[#d4a04d] hover:to-[#f5d58b] text-[#101010] font-bold py-3 rounded-xl transition duration-300 shadow-lg disabled:opacity-60";

  return (
    <div className="min-h-screen bg-[#080d18] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl shadow-2xl border border-[#c99545]/30">

        {/* LEFT BRANDING SECTION */}

        <div className="relative flex flex-col justify-center bg-gradient-to-br from-[#101827] via-[#101820] to-[#101d19] px-8 py-12 md:px-12">

          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4a04d] to-transparent"></div>

          <div className="mb-14">
            <div className="flex items-center gap-3 mb-14">
              <div className="w-11 h-11 rounded-full border border-[#d4a04d] flex items-center justify-center text-2xl">
                ✦
              </div>

              <h2 className="text-xl font-bold tracking-wider text-[#e6b85c]">
                ROYAL BITES
              </h2>
            </div>

            <p className="text-[#d4a04d] text-sm tracking-[0.3em] uppercase mb-4">
              Welcome to
            </p>

            <h1 className="text-4xl md:text-5xl font-serif italic text-white leading-tight">
              Royal Bites
            </h1>

            <p className="text-gray-400 mt-5 leading-7 text-sm">
              Experience the taste of luxury. Join our family and discover
              delicious moments, unforgettable flavours and exclusive
              dining experiences.
            </p>

            <div className="w-16 h-[2px] bg-[#d4a04d] mt-8"></div>
          </div>

          <div className="space-y-5">

            {[
              "Exclusive dining experiences",
              "Discover our special dishes",
              "Enjoy delicious moments",
              "Be a part of Royal Bites",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full border border-[#d4a04d] text-[#d4a04d] flex items-center justify-center text-xs">
                  ✓
                </span>

                <p className="text-gray-300 text-sm">{item}</p>
              </div>
            ))}

          </div>

          <p className="text-gray-600 text-xs mt-16 tracking-widest">
            TASTE THE ROYAL EXPERIENCE
          </p>

        </div>

        {/* RIGHT SIGNUP / OTP SECTION */}

        <div className="bg-[#111827] px-7 py-10 md:px-10 md:py-12 flex flex-col justify-center">

          {showOTP ? (

            <>
              <div className="mb-8">
                <p className="text-[#d4a04d] text-xs tracking-[0.25em] uppercase mb-3">
                  Email verification
                </p>

                <h2 className="text-3xl font-serif text-white mb-3">
                  Verify Your Email
                </h2>

                <p className="text-gray-400 text-sm leading-6">
                  Enter the 6-digit verification code sent to:
                </p>

                <p className="text-[#e6b85c] text-sm mt-2 break-all">
                  {email}
                </p>
              </div>

              <form onSubmit={handleVerifyOTP}>

                <label className={labelStyle}>
                  Verification OTP
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter 6-digit OTP"
                  maxLength="6"
                  required
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                  className={`${inputStyle} text-center tracking-[0.5em] text-lg`}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className={`${goldButton} mt-6`}
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>

              </form>
            </>

          ) : (

            <>
              <div className="mb-7">
                <p className="text-[#d4a04d] text-xs tracking-[0.25em] uppercase mb-3">
                  Become a member
                </p>

                <h2 className="text-3xl font-serif text-white mb-2">
                  Create Account
                </h2>

                <p className="text-gray-400 text-sm">
                  Already a member?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="text-[#e6b85c] hover:underline"
                  >
                    Sign in here
                  </button>
                </p>
              </div>

              <form onSubmit={handlesubmit}>

                {/* FULL NAME */}

                <div className="mb-5">
                  <label className={labelStyle}>
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputStyle}
                  />
                </div>

                {/* EMAIL */}

                <div className="mb-5">
                  <label className={labelStyle}>
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputStyle}
                  />
                </div>

                {/* PASSWORD AND CONFIRM PASSWORD */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">

                  <div>
                    <label className={labelStyle}>
                      Password
                    </label>

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={inputStyle}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[#d4a04d] text-xs mt-2 hover:underline"
                    >
                      {showPassword ? "Hide Password" : "Show Password"}
                    </button>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Confirm Password
                    </label>

                    <input
                      type="password"
                      placeholder="Confirm password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={inputStyle}
                    />
                  </div>

                </div>

                {/* TERMS AND CONDITIONS */}

                <div className="flex items-start gap-3 mb-6">

                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 accent-[#d4a04d] w-4 h-4 cursor-pointer"
                  />

                  <label className="text-gray-400 text-xs leading-5">
                    By creating an account, you agree to our{" "}
                    <span className="text-[#e6b85c]">
                      Terms & Conditions
                    </span>{" "}
                    and{" "}
                    <span className="text-[#e6b85c]">
                      Privacy Policy
                    </span>.
                  </label>

                </div>

                {/* CREATE ACCOUNT BUTTON */}

                <button
                  type="submit"
                  disabled={loading}
                  className={goldButton}
                >
                  {loading ? "Please wait..." : "CREATE MY ACCOUNT"}
                </button>

                {/* FORGOT PASSWORD */}

                <div className="text-center mt-5">
                  <button
                    type="button"
                    onClick={foregetpass}
                    className="text-gray-400 text-sm hover:text-[#e6b85c] transition"
                  >
                    Forgot Password?
                  </button>
                </div>

              </form>
            </>

          )}

        </div>

      </div>

    </div>
  );
}

export default Signup;
