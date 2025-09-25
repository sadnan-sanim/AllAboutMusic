import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";

const UpdateProfile = () => {
  const { user, setUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: user?.name || "",
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Use JSON body instead of FormData for PATCH
      const updateData = {};
      if (data.name && data.name !== user.name) {
        updateData.name = data.name;
      }
      if (data.password) {
        updateData.password = data.password;
      }
      if (!updateData.name && !updateData.password) {
        toast.error("No changes detected", {
          position: "top-right",
          autoClose: 3000,
        });
        setIsLoading(false);
        return;
      }
      const response = await fetch(`http://localhost:5000/user/${user._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });
      const result = await response.json();
      // Defensive: support both result.user and result as user
      const updatedUser = result.user || (result.name ? result : null);
      if (result.status && updatedUser) {
        setUser(updatedUser);
        toast.success("Profile updated successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
        reset({
          name: updatedUser.name,
          password: "",
        });
      } else {
        toast.error(result.message || "Failed to update profile", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("An error occurred while updating profile", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    reset({
      name: user.name,
      password: "",
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6 flex items-center">
        <span className="text-3xl mr-3">👤</span>
        Update Profile
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-600">
            Full Name (Optional)
          </label>
          <input
            type="text"
            className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            placeholder="Enter your full name"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm font-medium">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-600">
            New Password (Optional)
          </label>
          <input
            type="password"
            className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            placeholder="Leave blank to keep current password"
            {...register("password", {
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters long",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm font-medium">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="flex gap-4 justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition font-semibold"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className={`px-6 py-3 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition font-semibold ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Updating...
              </span>
            ) : (
              "Update Profile"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProfile;
