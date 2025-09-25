import React from "react";
import { Link } from "react-router-dom";
const ServiceCard = ({ service }) => {
  return (
    <Link
      to={`/service-details/${service._id}`}
      className="border rounded-lg p-4 shadow hover:shadow-lg transition"
    >
      <img
        src={service.image}
        alt={service.name}
        className="w-80 h-48 object-cover rounded mb-3 mx-auto"
      />
      <h3 className="text-center text-xl font-bold mt-3 ">{service.name}</h3>
      <p className="text-sm font-medium text-black mt-1">{service.details}</p>
    </Link>
  );
};

export default ServiceCard;
