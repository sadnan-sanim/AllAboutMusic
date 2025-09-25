import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";
import PaymentHistory from "../../components/Dashboard/PaymentHistory";
import AppointmentHistory from "../../components/Dashboard/AppointmentHistory";
import UpdateProfile from "../../components/Dashboard/UpdateProfile";

const Dashboard = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (user.role === "user") navigate("/dashboard");
    if (user.role === "admin") navigate("/admin");
    if (user.role === "staff") navigate("/staff");
  }, [user.role, navigate]);

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return <UpdateProfile />;
      case "payments":
        return (
          <div className="shadow p-2 rounded border border-purple-700">
            <PaymentHistory />
          </div>
        );
      case "appointments":
        return (
          <div className="shadow p-2 rounded border border-purple-700">
            <AppointmentHistory />
          </div>
        );
      default:
        return (
          <div className="w-full grid grid-cols-1 gap-10">
            <div className="shadow p-2 rounded border border-purple-700">
              <PaymentHistory />
            </div>
            <div className="shadow p-2 rounded border border-purple-700">
              <AppointmentHistory />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <button onClick={() => logOut()} className="px-6 py-2 text-white ">
              Log Out
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab("overview")}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "overview"
                    ? "border-sky-500 text-sky-600"
                    : "border-transparent "
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("profile")}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "profile"
                    ? "border-sky-500 text-sky-600"
                    : "border-transparent "
                }`}
              >
                Update Profile
              </button>
              <button
                onClick={() => setActiveTab("payments")}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "payments"
                    ? "border-sky-500 text-sky-600"
                    : "border-transparent "
                }`}
              >
                Payment History
              </button>
              <button
                onClick={() => setActiveTab("appointments")}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "appointments"
                    ? "border-sky-500 text-sky-600"
                    : "border-transparent "
                }`}
              >
                Appointments
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-5">{renderTabContent()}</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
