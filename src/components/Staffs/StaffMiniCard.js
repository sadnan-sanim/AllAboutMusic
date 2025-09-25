import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BookingModal from "../Booking/BookingModal";
import useAuth from "../../hooks/useAuth";

const StaffMiniCard = ({ staff }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setStaff, setService, setSlot } = useAuth();
  const { id } = useParams(); // Changed from serviceId to id

  const openModal = async () => {
    setLoading(true);
    setStaff(staff);

    console.log("Service ID from params:", id); // Debug log

    // Fetch the service data using the id parameter
    if (id) {
      try {
        const response = await fetch(`http://localhost:5000/service/${id}`);
        const result = await response.json();

        console.log("Service fetch result:", result); // Debug log

        if (result.status) {
          setService(result.service);
          console.log("Service set:", result.service); // Debug log
        } else {
          console.error("Failed to fetch service:", result.message);
        }
      } catch (error) {
        console.error("Error fetching service:", error);
      }
    } else {
      console.warn("No service ID found in URL params");
    }

    setLoading(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setStaff({});
    setSlot({}); // You removed this in your version - add it back
    setService({}); // Clear service when closing modal
  };

  return (
    <div
      id="staff-minicard"
      className="bg-white border rounded-lg shadow-md p-4 hover:shadow-xl transition ease-in-out"
    >
      <div className="text-center">
        <img
          src={staff.image}
          alt={staff.name}
          className="w-24 h-24 rounded-full mx-auto"
        />
        <h3 className="text-xl font-semibold mt-4">{staff.name}</h3>
        <p className="text-sm text-gray-600 mt-2">{staff.bio}</p>
        <p className="text-sm text-gray-800 mt-2 font-bold">৳ {staff.rate}</p>
        <div className="flex justify-center space-x-4 mt-4">
          <button
            onClick={openModal}
            disabled={loading} // Disable while loading
            className={`text-white rounded-md py-2 px-4 transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-700"
            }`}
          >
            {loading ? "Loading..." : "Book Now"}
          </button>
          <button
            className="bg-blue-500 text-white rounded-md py-2 px-4 hover:bg-blue-700 transition"
            onClick={() => navigate(`/staff-details/${staff._id}`)}
          >
            View Profile
          </button>
        </div>
      </div>
      <BookingModal isOpen={isModalOpen} onClose={closeModal}>
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-auto">
            <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t">
              <h3 className="text-lg font-semibold">Available Slots</h3>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 focus:outline-none ms-auto inline-flex justify-center items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            {/* Add your slots content here */}
          </div>
        </div>
      </BookingModal>
    </div>
  );
};

export default StaffMiniCard;
