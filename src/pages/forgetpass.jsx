import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Forget() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("")
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email })
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setStep(2);
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Forgot Password Error:", error);
      alert("Something went wrong!");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, otp })
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setStep(3);
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("OTP Verification Error:", error);
      alert("Something went wrong!");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/reset-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, newPassword })
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        navigate("/login");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Reset Password Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-700">
          Forget Password?
        </h2>

        {step === 1 && (
          <form onSubmit={handlesubmit}>
            <label>Enter your registered here:</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mt-2 mb-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />

            <div className="flex flex-col items-center mt-4">
              <button
                className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-xl "
                type="submit"
              >
                Forget Pass
              </button>
            </div>
          </form>

        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <label>Enter OTP:</label>

            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
              className="w-full border border-gray-300 rounded-lg p-3 mt-2 mb-4"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-xl"
            >
              Verify OTP
            </button>
          </form>
        )}
        {step === 3 && (
          <form onSubmit={handleResetPassword}>
            <label>Enter New Password:</label>

            <input
              type="password"
              placeholder="Enter New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border border-gray-300 rounded-lg p-3 mt-2 mb-4"
            />

            <label>Confirm New Password:</label>

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border border-gray-300 rounded-lg p-3 mt-2 mb-4"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-xl"
            >
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Forget;
