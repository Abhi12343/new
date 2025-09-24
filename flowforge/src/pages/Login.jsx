// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { SignupModal } from "../components/Modals";
import { authAPI } from "../services/api";

const Login = () => {
  const navigate = useNavigate();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    if (!loginData.email.trim() || !loginData.password.trim()) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login(loginData);

      if (response.success) {
        // ✅ Store JWT and user data in localStorage
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));

        alert("Login successful!");
        navigate("/dashboard");
      } else {
        alert(response.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // 🔹 Simulate Google login for now
    navigate("/dashboard");
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-[#f4f6f8]">
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img
              src="flowforge.svg"
              alt="FlowForge Logo"
              className="h-48 w-auto"
            />
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Log in
          </h2>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={loginData.email}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition duration-200 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          {/* Sign Up Link */}
          <p className="mt-4 text-sm text-center text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={() => setShowSignupModal(true)}
              className="text-blue-600 font-medium hover:underline"
            >
              Sign up
            </button>
          </p>

          {/* Divider */}
          <div className="mt-6 flex items-center">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-3 text-gray-400 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {/* Google Login Button */}
          <button
            onClick={handleGoogleLogin}
            className="mt-4 w-full flex items-center justify-center border border-gray-300 rounded-md py-2 hover:bg-gray-100 transition"
          >
            <FcGoogle className="w-5 h-5 mr-2" />
            Sign in with Google
          </button>
        </div>
      </div>

      {/* Signup Modal */}
      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        onSuccess={() => navigate("/dashboard")}
      />
    </>
  );
};

export default Login;
