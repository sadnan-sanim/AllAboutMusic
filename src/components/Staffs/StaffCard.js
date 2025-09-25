import React from "react";
import { useNavigate } from "react-router-dom";

const StaffCard = ({ staff }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 border hover:border-sky-800 rounded-md shadow-xl p-5">
      <div className="md:flex items-center">
        <div className="">
          <img
            src={staff.image}
            className="w-24 rounded-full mx-auto"
            alt={staff.name}
          />
        </div>
        <div className="md:pl-5 md:mt-0 mt-5">
          <h2 className="text-xl font-bold ">{staff.name}</h2>
          <h3 className="text-sm font-bold ">{staff.bio}</h3>
          <h3 className="text-xs text-blue-800 ">{staff.location}</h3>
          <h4 className="text-sm text-blue-950 ">
            ৳ {Number(staff.rate).toLocaleString()}
          </h4>
        </div>
      </div>
      <p className="line-clamp-2 mt-5 text-justify text-sm text-blue-700 pl-5">
        {staff.details}
      </p>
      <div className="flex flex-wrap gap-1 items-center my-2 text-xs pl-5 h-32 lg:h-20">
        {staff.services.length > 3 ? (
          <>
            {staff.services.slice(0, 3).map((service, index) => (
              <p
                key={service}
                className="mr-2 p-2 border border-blue-800 rounded-full"
              >
                {service}
              </p>
            ))}
            <p className="pl-2 ">and {staff.services.length - 3} more...</p>
          </>
        ) : (
          staff.services.map((service, index) => (
            <p
              key={index}
              className="mr-2 p-2 border border-blue-800 rounded-full"
            >
              {service}
            </p>
          ))
        )}
      </div>
      <div className="pl-5">
        <button
          onClick={() => {
            navigate(`/staff-details/${staff._id}`);
          }}
          className="bg-blue-500 text-white rounded-full py-2 px-4 hover:bg-blue-700 transition"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default StaffCard;
