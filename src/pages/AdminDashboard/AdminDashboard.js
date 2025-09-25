import React, { useEffect } from "react";
import Navbar from "../../components/Navbar";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import CreateUser from "../../components/Admin/UserModule/CreateUser";
import { ToastContainer } from "react-toastify";
import ViewUsers from "../../components/Admin/UserModule/ViewUsers";
import CreateCategory from "../../components/Admin/CategoryModule/CreateCategory";
import ViewCategory from "../../components/Admin/CategoryModule/ViewCategory";
import CreateSlot from "../../components/Admin/SlotModule/CreateSlot";
import ViewSlots from "../../components/Admin/SlotModule/ViewSlots";
import CreateService from "../../components/Admin/ServiceModule/CreateService";
import ViewServices from "../../components/Admin/ServiceModule/ViewServices";
import CreateStaff from "../../components/Admin/StaffModule/CreateStaff";
import ViewStaff from "../../components/Admin/StaffModule/ViewStaff";
import ViewAllPayments from "../../components/Admin/PaymentsModule/ViewAllPayments";
import CreateGuides from "../../components/Admin/GuideModule/CreateGuides";
import ViewAllGuides from "../../components/Admin/GuideModule/ViewAllGuides";

const AdminDashboard = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user.role === "user") navigate("/dashboard");
    if (user.role === "admin") navigate("/admin");
    if (user.role === "staff") navigate("/staff");
  }, [user.role, navigate]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto p-4">
        {/* Welcome Card with Enhanced Styling */}
        <div className="bg-white/95 backdrop-blur-lg p-6 rounded-lg shadow-lg border border-white/20 mb-8 hover:shadow-xl transition-all duration-300">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4">
            Welcome, <span className="text-sky-600">{user.name}</span>
          </h1>
          <p className="text-gray-600 mb-6">
            This is your admin dashboard. Here you can manage various aspects of
            the platform.
          </p>
          <div className="flex justify-center">
            <button
              onClick={() => logOut()}
              className="px-6 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-8">
          {/* User Module */}
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              User Module
            </h2>
            <CreateUser />
            <ViewUsers />
          </div>

          {/* Category Module */}
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              Category Module
            </h2>
            <CreateCategory />
            <ViewCategory />
          </div>
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              Slot Module
            </h2>
            <CreateSlot />
            <ViewSlots />
          </div>
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              Service Module
            </h2>
            <CreateService />
            <ViewServices />
          </div>
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              Staff Module
            </h2>
            <CreateStaff />
          </div>
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              Staff list
            </h2>
            <ViewStaff />
          </div>
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
              Create Guides
            </h2>
            <CreateGuides />
          </div>
          <div className="bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
            <ViewAllGuides />
          </div>
        </div>
        {/* breaks div */}
        <div className="bg-white/95 backdrop-blur-lg mt-5 rounded-lg shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
          <h2 className="flex items-center justify-center bg-gradient-to-r from-sky-700 to-sky-800 text-white p-4 font-semibold text-lg shadow-sm">
            Payment History
          </h2>
          <ViewAllPayments />
        </div>
      </div>

      {/* Toast Container with Enhanced Styling */}
      <ToastContainer
        autoClose={2000}
        position="top-right"
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        className="!mt-16"
      />
    </div>
  );
};

export default AdminDashboard;
