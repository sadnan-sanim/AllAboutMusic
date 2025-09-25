import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const SignUp = () => {
  const { setUser } = useAuth();

  const [signUpError, setSignUpError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setSignUpError("");
    setSuccessMessage("");

    const formData = {
      name: data.name,
      email: data.email,
      password: data.password,
      role: "user",
    };

    try {
      const response = await fetch("http://localhost:5000/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.status) {
        localStorage.setItem("uid", result.user._id);
        setUser(result.user);
        result.user.role = "user" && navigate("/dashboard");
        result.user.role = "staff" && navigate("/admin");
        result.user.role = "admin" && navigate("/staff");
        setSuccessMessage(
          "Account created successfully! Redirecting to login..."
        );
        reset(); // Reset form using react-hook-form

        // Redirect to login page after 2 seconds
      } else {
        setSignUpError(result.message || "Signup failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setSignUpError(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-r from-blue-400 to-blue-600 flex justify-center items-center">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <h1 className="text-center text-3xl font-semibold text-gray-800">
              Create Account
            </h1>

            {/* Success Message */}
            {successMessage && (
              <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {signUpError && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {signUpError}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                autoComplete="name"
                className="w-full p-4 mt-2 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
              />
              {errors.name && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full p-4 mt-2 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                autoComplete="new-password"
                className="w-full p-4 mt-2 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              {errors.password && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </span>
              )}
            </div>

            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Already have an account?
                <Link
                  to="/login"
                  className="font-semibold text-sky-600 hover:underline"
                >
                  Login here
                </Link>
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 bg-sky-700 hover:bg-sky-800 text-white font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                isLoading ? "bg-gray-400 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
