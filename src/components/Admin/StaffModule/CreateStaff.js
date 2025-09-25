import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../../hooks/useAuth";

const CreateStaff = () => {
  const [staffError, setStaffError] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { services } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm();

  // Handle service selection
  const handleServiceToggle = (serviceName) => {
    setSelectedServices((prev) => {
      const newSelection = prev.includes(serviceName)
        ? prev.filter((s) => s !== serviceName)
        : [...prev, serviceName];
      setValue("services", newSelection);
      return newSelection;
    });
  };

  const removeService = (serviceName) => {
    setSelectedServices((prev) => {
      const newSelection = prev.filter((s) => s !== serviceName);
      setValue("services", newSelection);
      return newSelection;
    });
  };

  const processStaffCreation = async (data) => {
    setStaffError("");
    // 1. Find user by name via new API
    let userId = null;
    let userEmail = null;
    try {
      const userRes = await fetch(
        `http://localhost:5000/user-by-name/${encodeURIComponent(data.name)}`
      );
      if (!userRes.ok) throw new Error("Failed to fetch user by name");
      const userResult = await userRes.json();
      if (
        !userResult.status ||
        !userResult.users ||
        userResult.users.length === 0
      ) {
        setStaffError(
          "No user found with this name. Please create the user first."
        );
        toast.error(
          "No user found with this name. Please create the user first."
        );
        return;
      }
      // Use the first match (or add logic for multiple matches if needed)
      userId = userResult.users[0].id || userResult.users[0]._id;
      userEmail = userResult.users[0].email;
    } catch (err) {
      setStaffError("Error fetching user by name");
      toast.error("Error fetching user by name");
      return;
    }

    // 2. Update user role to staff using PATCH /user/:id/role
    const btn = document.getElementById("create_staff_btn");
    btn.innerText = "Processing...";
    btn.disabled = true;
    try {
      const userUpdatePayload = { role: "staff" };
      const userUpdateRes = await fetch(
        `http://localhost:5000/user/${userId}/role`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userUpdatePayload),
        }
      );
      const userUpdateResult = await userUpdateRes.json();
      if (!userUpdateRes.ok || !userUpdateResult.status) {
        throw new Error(
          userUpdateResult.message || "Failed to update user role"
        );
      }
    } catch (err) {
      setStaffError(err.message || "Failed to update user role");
      btn.innerText = "Register as Staff";
      btn.disabled = false;
      toast.error(err.message || "Failed to update user role");
      return;
    }

    // 3. Create staff record
    const staffPayload = {
      userId,
      name: data.name,
      email: userEmail,
      bio: data.bio,
      location: data.location,
      rate: parseFloat(data.rate) || 0,
      details: data.details,
      services: selectedServices,
      image: data.image,
    };
    try {
      const staffRes = await fetch("http://localhost:5000/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staffPayload),
      });
      const staffResult = await staffRes.json();
      if (staffRes.ok && staffResult.status) {
        setStaffError("");
        setSelectedServices([]);
        reset();
        btn.innerText = "Register as Staff";
        btn.disabled = false;
        toast.success("User successfully registered as staff.");
      } else {
        setStaffError(staffResult.message || "Failed to create staff record");
        btn.innerText = "Register as Staff";
        btn.disabled = false;
        toast.error(staffResult.message || "Failed to create staff record");
      }
    } catch (err) {
      setStaffError(err.message || "Failed to create staff record");
      btn.innerText = "Register as Staff";
      btn.disabled = false;
      toast.error(err.message || "Failed to create staff record");
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          Register User as Staff
        </h3>
        <p className="text-sm text-gray-600">
          Update an existing user's role to staff member with additional details
        </p>
      </div>

      {/* Form */}
      <form
        id="create_staff_form"
        onSubmit={handleSubmit(processStaffCreation)}
        className="space-y-5"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name*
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

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Short Bio
          </label>
          <textarea
            placeholder="Short bio"
            rows="2"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 resize-vertical ${
              errors.bio
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("bio")}
          />
          {errors.bio && (
            <p className="mt-1 text-xs text-red-600">{errors.bio.message}</p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location*
          </label>
          <input
            type="text"
            placeholder="Enter location"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.location
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("location", { required: "Location is required" })}
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-600">
              {errors.location.message}
            </p>
          )}
        </div>

        {/* Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Rate (per hour)
          </label>
          <input
            type="number"
            step="100"
            placeholder="Enter rate"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.rate
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("rate", { required: "Rate is required", min: 0 })}
          />
          {errors.rate && (
            <p className="mt-1 text-xs text-red-600">{errors.rate.message}</p>
          )}
        </div>

        {/* Details */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Details
          </label>
          <textarea
            placeholder="Enter details"
            rows="3"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 resize-vertical ${
              errors.details
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("details")}
          />
          {errors.details && (
            <p className="mt-1 text-xs text-red-600">
              {errors.details.message}
            </p>
          )}
        </div>

        {/* Services (Custom Multi-select Dropdown) */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Services
          </label>

          {/* Hidden input for form validation */}
          <input
            type="hidden"
            {...register("services")}
            value={selectedServices}
          />

          {/* Custom Dropdown */}
          <div className="relative">
            {/* Dropdown Button */}
            <button
              type="button"
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 text-left flex justify-between items-center ${
                errors.services
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 hover:border-gray-400 bg-white"
              }`}
            >
              <span className="text-gray-700">
                {selectedServices.length > 0
                  ? `${selectedServices.length} service(s) selected`
                  : "Select services"}
              </span>
              <svg
                className={`w-5 h-5 text-gray-400 transform transition-transform ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Dropdown Options */}
            {isServicesOpen && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {services && services.length > 0 ? (
                  services.map((srv) => {
                    const serviceName = srv.name || srv;
                    const isSelected = selectedServices.includes(serviceName);

                    return (
                      <div
                        key={srv._id || serviceName}
                        onClick={() => handleServiceToggle(serviceName)}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-50 flex items-center space-x-2 ${
                          isSelected ? "bg-sky-50" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}} // Controlled by onClick
                          className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-gray-300 rounded"
                        />
                        <span
                          className={`text-sm ${
                            isSelected
                              ? "text-sky-700 font-medium"
                              : "text-gray-700"
                          }`}
                        >
                          {serviceName}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="px-4 py-2 text-sm text-gray-500">
                    No services available
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Selected Services Display */}
          {selectedServices.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedServices.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800"
                >
                  {service}
                  <button
                    type="button"
                    onClick={() => removeService(service)}
                    className="ml-2 inline-flex items-center justify-center w-4 h-4 text-sky-400 hover:text-sky-600"
                  >
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          )}

          {errors.services && (
            <p className="mt-1 text-xs text-red-600">
              {errors.services.message}
            </p>
          )}
        </div>

        {/* Image URL */}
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
            {...register("image")}
          />
          {errors.image && (
            <p className="mt-1 text-xs text-red-600">{errors.image.message}</p>
          )}
        </div>

        {/* Error Message */}
        {staffError && (
          <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-lg">
            {staffError}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-3">
          <button
            id="create_staff_btn"
            type="submit"
            className="w-full py-3 px-6 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            Register as Staff
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStaff;
