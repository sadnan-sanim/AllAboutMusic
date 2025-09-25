import React, { useEffect } from "react";
import Navbar from "../../components/Navbar";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import StaffPaymentHistory from "../../components/StaffDashboard/StaffPaymentHistory";
import StaffAppointmentHistory from "../../components/StaffDashboard/StaffAppointmentHistory";

const StaffDashboard = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user.role === "user") navigate("/dashboard");
    if (user.role === "admin") navigate("/admin");
    if (user.role === "staff") navigate("/staff");
  }, [user.role, navigate]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4">
            Welcome, Staff <span className="text-sky-500">{user.name}</span>
          </h1>

          <div className="flex justify-center mt-6">
            <button
              onClick={() => logOut()}
              className="px-6 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 transition"
            >
              Log Out
            </button>
          </div>
          <div className="w-full grid grid-cols-1 gap-10 mt-5">
            <div className="shadow p-2 rounded border border-purple-700">
              <StaffPaymentHistory />
            </div>
            <div className="shadow p-2 rounded border border-purple-700">
              <StaffAppointmentHistory />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
