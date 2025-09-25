import React from "react";
import useAuth from "../../../hooks/useAuth";
import { toast } from "react-toastify";
import deleteButton from "../../../images/delete.svg";

const ViewSlots = () => {
  const { slots, setSlots } = useAuth(); // Fetch slots from the context

  // Delete slot handler
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this slot?"
    );
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/slot/${id}`, {
          method: "DELETE",
        });

        const result = await response.json();
        if (result.status) {
          // Remove the deleted slot from the state
          setSlots((prevSlots) => prevSlots.filter((slot) => slot._id !== id));
          toast.warning("Slot deleted");
        } else {
          toast.error(result.message || "Failed to delete the slot");
        }
      } catch (err) {
        console.error("Error during slot deletion:", err);
        toast.error("An error occurred while deleting the slot");
      }
    }
  };

  return (
    <div className="overflow-auto my-5 max-h-80 p-2">
      <table className="min-w-full border relative">
        <thead className="bg-purple-800 text-white sticky top-0 z-10 border-b">
          <tr>
            <th className="text-sm font-medium text-white p-3 py-3 h-12 align-middle text-left">
              #
            </th>
            <th className="text-sm font-medium text-white p-3 py-3 h-12 align-middle text-left">
              Label
            </th>
            <th className="text-sm font-medium text-white p-3 py-3 h-12 align-middle text-left">
              Start Time
            </th>
            <th className="text-sm font-medium text-white p-3 py-3 h-12 align-middle text-left">
              End Time
            </th>
            <th className="text-sm font-medium text-white p-3 py-3 h-12 align-middle text-left">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {slots.length > 0 &&
            slots.map((slot, index) => (
              <tr
                key={slot._id}
                className="odd:bg-gray-100 even:bg-white border-b"
              >
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {index + 1}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {slot.label}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {slot.start_time}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {slot.end_time}
                </td>

                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  <button
                    onClick={() => handleDelete(slot._id)} // Handle delete on SVG click
                    className="cursor-pointer"
                  >
                    {/* Replace DEL text with the imported SVG */}
                    <img
                      src={deleteButton} // Use the imported SVG as an image source
                      alt="Delete"
                      width="20"
                      height="20"
                      className="hover:opacity-80 transition-opacity duration-300"
                    />
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewSlots;
