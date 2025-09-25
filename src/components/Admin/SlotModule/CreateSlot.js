import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../../hooks/useAuth";

const CreateSlot = () => {
  const [slotError, setSlotError] = useState(""); // Changed to slotError
  const { setSlots } = useAuth(); // Assuming useAuth provides setSlots for updating slots

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const processCreateSlot = (data) => {
    const formData = {
      label: data.label,
      start_time: data.start_time, // start time
      end_time: data.end_time, // end time
    };

    const btn = document.getElementById("create_slot_btn");
    btn.innerText = "Processing...";
    btn.disabled = true;

    fetchData(formData, btn);
  };

  const fetchData = async (formData, btn) => {
    try {
      const response = await fetch("http://localhost:5000/slot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.status) {
        setSlotError(""); // Reset error if successful
        document.getElementById("create_slot_form").reset(); // Reset the form
        btn.innerText = "Create Slot";
        btn.disabled = false;
        toast.success(`${result.message}`);

        // Fetch updated slots list
        const fetchSlots = async () => {
          try {
            const response = await fetch("http://localhost:5000/slots");
            const result = await response.json();
            if (result.status) {
              setSlots(result.slots); // Update the slots state
            } else {
              console.log(result);
            }
          } catch (err) {
            console.log(err);
          }
        };
        fetchSlots();
      } else {
        setSlotError(result.message); // Set the error message if failed
        document.getElementById("create_slot_form").reset(); // Reset the form
        btn.innerText = "Create Slot";
        btn.disabled = false;
        toast.error(`${result.message}`);
      }
    } catch (err) {
      console.error("Error during slot creation:", err);
      btn.innerText = "Try Again";
      btn.disabled = false;
      toast.error("An error occurred during slot creation");
    }
  };

  return (
    <div className="p-6 bg-white border-t border-gray-200">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Add New Slot
        </h3>
        <p className="text-sm text-gray-600">
          Create a new time slot for scheduling events
        </p>
      </div>

      <form
        id="create_slot_form"
        onSubmit={handleSubmit(processCreateSlot)}
        className="space-y-4"
      >
        {/* Slot Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Slot Name
          </label>
          <input
            type="text"
            placeholder="Enter slot name"
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.name
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
            {...register("label", {
              required: "Slot name is required",
            })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Start Time Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Time
          </label>
          <input
            type="time"
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.start_time
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
            {...register("start_time", {
              required: "Start time is required",
            })}
          />
          {errors.start_time && (
            <p className="mt-1 text-xs text-red-600">
              {errors.start_time.message}
            </p>
          )}
        </div>

        {/* End Time Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Time
          </label>
          <input
            type="time"
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${
              errors.end_time
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
            {...register("end_time", {
              required: "End time is required",
            })}
          />
          {errors.end_time && (
            <p className="mt-1 text-xs text-red-600">
              {errors.end_time.message}
            </p>
          )}
        </div>

        {/* Slot Error Message */}
        {slotError && (
          <div className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-md">
            {slotError}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            id="create_slot_btn"
            type="submit"
            className="w-full py-2 px-4 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Create Slot
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateSlot;
