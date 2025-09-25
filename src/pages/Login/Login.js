import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
const Login = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const [loginError, setLoginError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false); // State for button processing
  useEffect(() => {
    user?.email && navigate(from, { replace: true });
  }, [from, navigate, user?.email]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => processLogin(data);

  const processLogin = (data) => {
    const formData = {
      email: data.email,
      password: data.password,
    };

    setIsProcessing(true); // Start processing (disable button and change text)

    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        const result = await response.json();
        if (result.status) {
          setUser(result.user);
          localStorage.setItem("uid", result.user._id);
          setLoginError("");
          // change later
          result.user.role = "user" && navigate("/dashboard");
          result.user.role = "admin" && navigate("/admin");
          result.user.role = "staff" && navigate("/staff");
          console.log(result);
          document.getElementById("login_form").reset(); // Reset form
        } else {
          setLoginError(result.message);
          document.getElementById("login_form").reset(); // Reset form
        }
      } catch (error) {
        fetchData(); // Retry on failure
      } finally {
        setIsProcessing(false); // Reset button state
      }
    };

    fetchData();
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 flex justify-center items-center">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-xl">
          <form
            id="login_form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <h1 className="text-center text-3xl font-semibold text-gray-800">
              Sign in
            </h1>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full p-4 mt-2 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <span className="text-red-500 text-sm mt-1">
                  * Email is required
                </span>
              )}
            </div>

            {/* Password Input uId uid   */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full p-4 mt-2 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <span className="text-red-500 text-sm mt-1">
                  * Password is required
                </span>
              )}
            </div>

            {/* Error Message */}
            <p className="my-2 text-rose-900">{loginError}</p>

            {/* Submit Button */}
            <button
              id="login_btn"
              type="submit"
              className="w-full py-3 bg-sky-700 hover:bg-sky-800 text-white font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              disabled={isProcessing} // Disable button while processing
            >
              {isProcessing ? "Processing Login ..." : "Login"}{" "}
              {/* Change text while processing */}
            </button>

            {/* Register Link */}
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                No account?
                <Link
                  to="/sign-up"
                  className="font-semibold text-sky-600 hover:underline"
                >
                  Register now
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
