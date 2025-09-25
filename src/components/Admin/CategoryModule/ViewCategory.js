import React from "react";
import useAuth from "../../../hooks/useAuth";
import { toast } from "react-toastify";
import deleteButton from "../../../images/delete.svg";

const ViewCategory = () => {
  const { categories, setCategories } = useAuth();
  console.log(categories);
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/category/${id}`, {
          method: "DELETE",
        });

        const result = await response.json();
        if (result.status) {
          // Remove the deleted user from the users list in the state
          setCategories((prevCategories) =>
            prevCategories.filter((categories) => categories._id !== id)
          );
          toast.warning("Category deleted");
        } else {
          toast.error(result.message || "Failed to delete the category");
        }
      } catch (err) {
        console.error("Error during category deletion:", err);
        toast.error("An error occurred while deleting the category");
      }
    }
  };
  return (
    <div className="overflow-auto my-5 max-h-80 p-2">
      <table className="min-w-full border relative">
        <thead className="bg-white border-b sticky -top-3">
          <tr>
            <th className="text-sm font-medium text-gray-900 p-3 text-left">
              #
            </th>
            <th className="text-sm font-medium text-gray-900 p-3 text-left">
              Name
            </th>

            <th className="text-sm font-medium text-gray-900 p-3 text-left">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {categories.length > 0 &&
            categories.map((categories, index) => (
              <tr
                key={categories._id}
                className="odd:bg-gray-100 even:bg-white border-b"
              >
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {index + 1}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {categories.name}
                </td>

                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  <button
                    onClick={() => handleDelete(categories._id)} // Handle delete on SVG click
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

export default ViewCategory;
