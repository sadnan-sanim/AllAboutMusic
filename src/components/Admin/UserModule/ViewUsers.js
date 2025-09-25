import React from "react";
import useAuth from "../../../hooks/useAuth";
import { toast } from "react-toastify";
import deleteButton from "../../../images/delete.svg"; // Importing the SVG file

const ViewUsers = () => {
  const { users, setUsers } = useAuth(); // Assuming useAuth provides both users and setUsers

  // Function to get role-based class
  const getRoleClass = (role) => {
    switch (role) {
      case "admin":
        return "bg-red-500 text-white"; // Red for admin
      case "staff":
        return "bg-yellow-500 text-black"; // Yellow for staff
      case "user":
        return "bg-green-500 text-white"; // Green for user
      default:
        return "bg-gray-300 text-black"; // Default color
    }
  };

  // Function to delete user
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/user/${id}`, {
          method: "DELETE",
        });

        const result = await response.json();
        if (result.status) {
          // Remove the deleted user from the users list in the state
          setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
          toast.warning("User deleted");
        } else {
          toast.error(result.message || "Failed to delete the user");
        }
      } catch (err) {
        console.error("Error during user deletion:", err);
        toast.error("An error occurred while deleting the user");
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
              Email
            </th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Role
            </th>
            <th className="text-sm font-medium text-white p-3 text-left">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 &&
            users.map((user, index) => (
              <tr
                key={user._id}
                className="odd:bg-gray-100 even:bg-white border-b"
              >
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {index + 1}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {user.name}
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap">
                  {user.email}
                </td>
                <td className="text-sm font-light p-3 whitespace-nowrap capitalize">
                  <span
                    className={`px-3 py-1 rounded-full ${getRoleClass(
                      user.role
                    )}`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="text-sm text-gray-900 font-light p-3 whitespace-nowrap ">
                  <button
                    onClick={() => handleDelete(user._id)} // Handle delete on SVG click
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

export default ViewUsers;
