import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const CATEGORY_OPTIONS = [
  { value: "Guitar", label: "Guitar" },
  { value: "Violin", label: "Violin" },
  { value: "Drums", label: "Drums" },
  { value: "Piano", label: "Piano" },
];
const SKILL_LEVEL_OPTIONS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "expert", label: "Expert" },
];

const CreateGuides = () => {
  const [guideError, setGuideError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const formData = {
      title: data.title,
      category: data.category,
      skillLevel: data.skillLevel,
      content: data.content,
      image: data.image || undefined, // Optional
    };
    const btn = document.getElementById("create_guide_btn");
    btn.innerText = "Processing...";
    btn.disabled = true;
    try {
      const response = await fetch("http://localhost:5000/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (result.status) {
        setGuideError("");
        reset();
        btn.innerText = "Create Guide";
        btn.disabled = false;
        toast.success(result.message || "Guide created successfully");
      } else {
        setGuideError(result.message || "Failed to create guide");
        btn.innerText = "Create Guide";
        btn.disabled = false;
        toast.error(result.message || "Failed to create guide");
      }
    } catch (err) {
      setGuideError("An error occurred during guide creation");
      btn.innerText = "Try Again";
      btn.disabled = false;
      toast.error("An error occurred during guide creation");
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 max-w-xl mx-auto">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          Add New Guide
        </h3>
        <p className="text-sm text-gray-600">
          Fill in the details to create a new learning guide
        </p>
      </div>
      <form
        id="create_guide_form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Guide Title
          </label>
          <input
            type="text"
            placeholder="Enter guide title"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.title
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("title", { required: "Guide title is required" })}
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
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
            {CATEGORY_OPTIONS.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-xs text-red-600">
              {errors.category.message}
            </p>
          )}
        </div>
        {/* Skill Level Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Skill Level
          </label>
          <select
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.skillLevel
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("skillLevel", { required: "Skill level is required" })}
            defaultValue=""
          >
            <option value="" disabled>
              Select skill level
            </option>
            {SKILL_LEVEL_OPTIONS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
          {errors.skillLevel && (
            <p className="mt-1 text-xs text-red-600">
              {errors.skillLevel.message}
            </p>
          )}
        </div>
        {/* Content */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Guide Content
          </label>
          <textarea
            placeholder="Enter guide content"
            rows="5"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 resize-vertical ${
              errors.content
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("content", { required: "Content is required" })}
          />
          {errors.content && (
            <p className="mt-1 text-xs text-red-600">
              {errors.content.message}
            </p>
          )}
        </div>
        {/* Image URL (optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL (optional)
          </label>
          <input
            type="url"
            placeholder="Enter image URL (optional)"
            className={`w-full px-4 py-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 ${
              errors.image
                ? "border-red-500 bg-red-50"
                : "border-gray-300 hover:border-gray-400 bg-white"
            }`}
            {...register("image")}
          />
        </div>
        {/* Error Message */}
        {guideError && (
          <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-lg">
            {guideError}
          </div>
        )}
        {/* Submit Button */}
        <div className="pt-3">
          <button
            id="create_guide_btn"
            type="submit"
            className="w-full py-3 px-6 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            Create Guide
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateGuides;
