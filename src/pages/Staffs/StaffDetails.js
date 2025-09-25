import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import StaffAbout from "../../components/Staffs/StaffAbout";
import StaffReview from "../../components/Staffs/StaffReview";
import useAuth from "../../hooks/useAuth";

const StaffDetails = () => {
  const { id } = useParams();
  const { staffs, loading } = useAuth();
  const staff = staffs.find((staff) => staff._id === id);

  const [tab, setTab] = useState("About");

  // Show loading spinner if data is not ready
  if (loading || !staff) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  const handleTabChange = (tabName) => {
    if (tab !== tabName) {
      setTab(tabName);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-2">
        {/* Staff Profile Section with darker background */}
        <div
          className="mt-5 p-6 rounded-lg shadow-lg relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(30, 41, 59, 0.85) 0%, rgba(51, 65, 85, 0.8) 50%, rgba(71, 85, 105, 0.85) 100%)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Prevent floating symbols on this section */}
          <div className="relative z-10">
            <div className="md:flex items-center h-44">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 shadow-xl">
                  <img
                    src={staff.image}
                    alt={staff.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="md:pl-5 md:m-0 mt-4 flex-grow">
                <h2 className="text-2xl font-bold text-white mb-1">
                  {staff.name}
                </h2>
                <h3 className="text-sm text-blue-200 mb-2">{staff.location}</h3>
                <h4 className="text-lg font-semibold text-green-300">
                  ৳ {Number(staff.rate).toLocaleString()}
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-5 pt-5 md:pt-0">
          <button
            onClick={() => handleTabChange("About")}
            style={{
              color: tab === "About" ? "#fff" : "#000",
              background: tab === "About" ? "#0ea5e9" : "transparent",
              borderBottom:
                tab === "About" ? "3px solid #0ea5e9" : "3px solid transparent",
              fontWeight: "bold",
              padding: "8px 16px",
              borderRadius: "8px 8px 0 0",
              transition: "all 0.2s",
            }}
            className="text-lg tracking-wide border-b-2 p-2 mr-2"
          >
            About
          </button>
          <button
            onClick={() => handleTabChange("Review")}
            style={{
              color: tab === "Review" ? "#fff" : "#000",
              background: tab === "Review" ? "#0ea5e9" : "transparent",
              borderBottom:
                tab === "Review"
                  ? "3px solid #0ea5e9"
                  : "3px solid transparent",
              fontWeight: "bold",
              padding: "8px 16px",
              borderRadius: "8px 8px 0 0",
              transition: "all 0.2s",
            }}
            className="text-lg tracking-wide border-b-2 p-2"
          >
            Ratings
          </button>
        </div>
      </div>
      {tab === "About" && <StaffAbout staff={staff} />}
      {tab === "Review" && <StaffReview staff={staff} />}
    </div>
  );
};

export default StaffDetails;
