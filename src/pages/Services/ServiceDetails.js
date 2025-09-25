import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import StaffMiniCard from "../../components/Staffs/StaffMiniCard";
import useAuth from "../../hooks/useAuth";

const ServiceDetails = () => {
  const { id } = useParams();
  const { user, staffs, services, loading } = useAuth();

  // Add loading state check
  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto p-2 text-white">
          <div className="text-center py-20">Loading...</div>
        </div>
      </div>
    );
  }

  // Add safety checks for data availability
  if (!services || !staffs) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto p-2 text-white">
          <div className="text-center py-20">No data available</div>
        </div>
      </div>
    );
  }

  const service = services.find((service) => service._id === id);

  // Check if service exists
  if (!service) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto p-2 text-white">
          <div className="text-center py-20">Service not found</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-2 text-white">
        <h1 className="text-xl lg:text-3xl my-6 lg:my-9 font-bold">
          {service.name}
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="w-full p-5 order-last lg:order-first">
            <img
              src={service.image}
              alt={service.name}
              className="max-w-full mx-left rounded-xl shadow-xl"
            />
            <h2 className="font-bold text-xl mt-10 py-2">{service.name}</h2>
            <p className="text-justify text-lg text-black">{service.details}</p>
          </div>
          {(user.role === "user" || !user.role) && (
            <div className="">
              <h2 className="font-bold">Technicians</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                {staffs
                  .filter((staff) => staff.services.includes(service.name))
                  .map((staff) => (
                    <StaffMiniCard key={staff._id} staff={staff} />
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
