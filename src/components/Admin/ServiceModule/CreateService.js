import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../../hooks/useAuth";

const CreateService = () => {
  const [serviceError, setServiceError] = useState("");
  const { setServices, categories } = useAuth(); // Get categories from context
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const processServiceCreation = (data) => {
    const formData = {
      name: data.name,
      category: data.category,
      details: data.details,
      image: data.image,
    };

    const btn = document.getElementById("create_service_btn");
    btn.innerText = "Processing...";
    btn.disabled = true;

    fetchData(formData, btn);
  };

  const fetchData = async (formData, btn) => {
    try {
      const response = await fetch("http://localhost:5000/service", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.status) {
        setServiceError("");
        document.getElementById("create_service_form").reset();
        btn.innerText = "Create Service";
        btn.disabled = false;
        toast.success(`${result.message}`);

        const fetchData = async () => {
          try {
            const response = await fetch("http://localhost:5000/services");
            const result = await response.json();
            if (result.status) {
              setServices(result.services);
            }
          } catch (err) {
            console.log(err);
          }
        };
        fetchData();
      } else {
        setServiceError(result.message);
        document.getElementById("create_service_form").reset();
        btn.innerText = "Create Service";
        btn.disabled = false;
        toast.error(`${result.message}`);
      }
    } catch (err) {
      console.error("Error during service creation:", err);
      btn.innerText = "Try Again";
      btn.disabled = false;
      toast.error("An error occurred during service creation");
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          Add New Service
        </h3>
        <p className="text-sm text-gray-600">
          Fill in the details to create a new service
        </p>
      </div>

      {/* Form */}
      <form
        id="create_service_form"
        onSubmit={handleSubmit(processServiceCreation)}
        className="space-y-5"
      >
        {/* Service Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Service Name
          </label>
          <input
            type="text"
            placeholder="Enter service name"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.name
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("name", { required: "Service name is required" })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Category Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.category
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("category", { required: "Category is required" })}
            defaultValue=""
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories &&
              categories.length > 0 &&
              categories.map((cat) => (
                <option key={cat._id || cat} value={cat.name || cat}>
                  {cat.name || cat}
                </option>
              ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-xs text-red-600">
              {errors.category.message}
            </p>
          )}
        </div>

        {/* Details Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Details
          </label>
          <textarea
            placeholder="Enter service details"
            rows="4"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 resize-vertical ${
              errors.details
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("details", { required: "Details are required" })}
          />
          {errors.details && (
            <p className="mt-1 text-xs text-red-600">
              {errors.details.message}
            </p>
          )}
        </div>

        {/* Image URL Input */}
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
        {serviceError && (
          <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-lg">
            {serviceError}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-3">
          <button
            id="create_service_btn"
            type="submit"
            className="w-full py-3 px-6 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            Create Service
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateService;
