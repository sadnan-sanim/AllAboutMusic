import React from "react";
import useAuth from "../../../hooks/useAuth";
import { toast } from "react-toastify";
import deleteButton from "../../../images/delete.svg"; // Importing the SVG file

const ViewServices = () => {
  const { services, setServices } = useAuth(); // Assuming useAuth provides both services and setServices

  // Function to delete service
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/service/${id}`, {
          method: "DELETE",
        });

        const result = await response.json();
        if (result.status) {
          // Remove the deleted service from the services list in the state
          setServices((prevServices) =>
            prevServices.filter((service) => service._id !== id)
          );
          toast.warning("Service deleted");
        } else {
          toast.error(result.message || "Failed to delete the service");
        }
      } catch (err) {
        console.error("Error during service deletion:", err);
        toast.error("An error occurred while deleting the service");
      }
    }
  };

  return (
    <div className="overflow-auto my-5 max-h-60">
      <table className="min-w-full border relative">
        <thead className="bg-purple-800 text-white sticky top-0 z-10 border-b">
          <tr>
            <th className="text-sm font-medium text-white p-3 text-left">#</th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Name
            </th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Category
            </th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Details
            </th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Image
            </th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 &&
            services.map((service, index) => (
              <tr
                key={service._id}
                className="odd:bg-gray-100 even:bg-white border-b"
              >
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {index + 1}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {service.name}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {service.category}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 max-w-xs truncate">
                  {service.details}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-12 h-12 object-cover rounded"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/48x48?text=No+Image";
                    }}
                  />
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  <button
                    onClick={() => handleDelete(service._id)} // Handle delete on SVG click
                    className="cursor-pointer rounded-full"
                  >
                    {/* Replace DEL text with the imported SVG */}
                    <img
                      src={deleteButton} // Use the imported SVG as an image source
                      alt="Delete"
                      width="25"
                      height="25"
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

export default ViewServices;
