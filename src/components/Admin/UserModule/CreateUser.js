import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../../hooks/useAuth";

const CreateUser = () => {
  const [signupError, setSignupError] = useState("");
  const { setUsers } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const processSignUp = (data) => {
    const formData = {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
      image: data.image, // Add image to formData
    };

    const btn = document.getElementById("sign_up_btn_admin");
    btn.innerText = "Processing...";
    btn.disabled = true;

    fetchData(formData, btn);
  };

  const fetchData = async (formData, btn) => {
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
        setSignupError("");
        document.getElementById("sign_up_form_admin").reset();
        btn.innerText = "Create User";
        btn.disabled = false;
        toast.success(`${result.message}`);

        const fetchData = async () => {
          try {
            const response = await fetch("http://localhost:5000/users");
            const result = await response.json();
            if (result.status) {
              const sortedUsers = result.users.sort((a, b) => {
                if (a.role < b.role) return -1;
                if (a.role > b.role) return 1;
                return 0;
              });
              setUsers(sortedUsers);
            }
          } catch (err) {
            console.log(err);
          }
        };
        fetchData();
      } else {
        setSignupError(result.message);
        document.getElementById("sign_up_form_admin").reset();
        btn.innerText = "Create User";
        btn.disabled = false;
        toast.error(`${result.message}`);
      }
    } catch (err) {
      console.error("Error during registration:", err);
      btn.innerText = "Try Again";
      btn.disabled = false;
      toast.error("An error occurred during registration");
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          Add New User
        </h3>
        <p className="text-sm text-gray-600">
          Fill in the details to create a new user account
        </p>
      </div>

      {/* Form */}
      <form
        id="sign_up_form_admin"
        onSubmit={handleSubmit(processSignUp)}
        className="space-y-5"
      >
        {/* Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter full name"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.name
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Email Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.email
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Password Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="Create password"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.password
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Role Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User Role
          </label>
          <select
            {...register("role", { required: "Role is required" })}
            defaultValue=""
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.role
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
          >
            <option value="" disabled>
              Select user role
            </option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
          </select>
          {errors.role && (
            <p className="mt-1 text-xs text-red-600">{errors.role.message}</p>
          )}
        </div>

        {/* Image Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="url"
            placeholder="Enter image URL"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.image
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("image", { required: "Image URL is required" })}
          />
          {errors.image && (
            <p className="mt-1 text-xs text-red-600">{errors.image.message}</p>
          )}
        </div>

        {/* Error Message */}
        {signupError && (
          <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-lg">
            {signupError}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-3">
          <button
            id="sign_up_btn_admin"
            type="submit"
            className="w-full py-3 px-6 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            Create User
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUser;
