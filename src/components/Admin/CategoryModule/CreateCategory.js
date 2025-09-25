import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../../hooks/useAuth";

const CreateCategory = () => {
  const [categoryError, setCategoryError] = useState("");
  const { setCategories } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const processCreateCategory = (data) => {
    const formData = {
      name: data.name,
    };

    const btn = document.getElementById("create_category_btn");
    btn.innerText = "Processing...";
    btn.disabled = true;

    fetchData(formData, btn);
  };

  const fetchData = async (formData, btn) => {
    try {
      const response = await fetch("http://localhost:5000/category", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.status) {
        setCategoryError("");
        document.getElementById("create_category_form").reset();
        btn.innerText = "Create Category";
        btn.disabled = false;
        toast.success(`${result.message}`);

        // Fetch updated categories list
        const fetchCategories = async () => {
          try {
            const response = await fetch("http://localhost:5000/categories");
            const result = await response.json();
            if (result.status) {
              const sortedCategories = result.categories.sort((a, b) => {
                if (a.name < b.name) {
                  return -1;
                }
                if (a.name > b.name) {
                  return 1;
                }
                return 0;
              });
              setCategories(sortedCategories);
            } else {
              console.log(result);
            }
          } catch (err) {
            console.log(err);
          }
        };
        fetchCategories();
      } else {
        setCategoryError(result.message);
        document.getElementById("create_category_form").reset();
        btn.innerText = "Create Category";
        btn.disabled = false;
        toast.error(`${result.message}`);
      }
    } catch (err) {
      console.error("Error during category creation:", err);
      btn.innerText = "Try Again";
      btn.disabled = false;
      toast.error("An error occurred during category creation");
    }
  };

  return (
    <div className="p-6 bg-white border-t border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Add New Category
        </h3>
        <p className="text-sm text-gray-600">
          Create a new category for organizing content
        </p>
      </div>

      <form
        id="create_category_form"
        onSubmit={handleSubmit(processCreateCategory)}
        className="space-y-4"
      >
        {/* Category Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category Name
          </label>
          <input
            type="text"
            placeholder="Enter category name"
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.name
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
            {...register("name", {
              required: "Category name is required",
              minLength: {
                value: 2,
                message: "Category name must be at least 2 characters",
              },
              maxLength: {
                value: 50,
                message: "Category name must not exceed 50 characters",
              },
              pattern: {
                value: /^[a-zA-Z0-9\s\-_]+$/,
                message:
                  "Category name can only contain letters, numbers, spaces, hyphens, and underscores",
              },
            })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Error Message */}
        {categoryError && (
          <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-md">
            {categoryError}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            id="create_category_btn"
            type="submit"
            className="w-full py-2 px-4 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Create Category
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCategory;
