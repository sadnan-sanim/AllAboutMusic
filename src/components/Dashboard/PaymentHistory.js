import React from "react";
import useAuth from "../../hooks/useAuth";

const PaymentHistory = () => {
  const { bookingsByEmail } = useAuth();

  // Filter bookings based on status

  // Sort bookings by date (newest first)

  const getStatusColor = (status) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (!bookingsByEmail || bookingsByEmail.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <div className="text-gray-400 mb-4">
          <svg
            className="w-16 h-16 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Payment History
        </h3>
        <p className="text-gray-500">You haven't made any bookings yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Payment History
        </h2>

        {/* Filter Controls */}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {bookingsByEmail.map((booking) => (
          <div
            key={booking._id}
            className="bg-white rounded-lg shadow-sm border overflow-hidden"
          >
            <div className="p-6">
              {/* Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                <div className="flex items-center space-x-4 mb-3 lg:mb-0">
                  <div className="flex-shrink-0">
                    <img
                      src={booking.service.image}
                      alt={booking.service.name}
                      className="w-12 h-12 rounded-lg object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/48x48?text=Service";
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {booking.service.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {booking.service.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {booking.status.charAt(0).toUpperCase() +
                      booking.status.slice(1)}
                  </span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Date & Time */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    Appointment
                  </h4>
                  <p className="text-sm text-gray-900 font-medium">
                    {formatDate(booking.date)}
                  </p>
                  <p className="text-sm text-gray-600">
                    {formatTime(booking.slot.start_time)} -{" "}
                    {formatTime(booking.slot.end_time)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {booking.slot.label}
                  </p>
                </div>

                {/* Staff Information */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    Technician
                  </h4>
                  <div className="flex items-center space-x-2">
                    {booking.staff.image ? (
                      <img
                        src={booking.staff.image}
                        alt={booking.staff.name}
                        className="w-8 h-8 rounded-full object-cover"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/32x32?text=Staff";
                        }}
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-600">
                          {booking.staff.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                  {booking.staff.location && (
                    <p className="text-xs text-gray-500 mt-1">
                      {booking.staff.location}
                    </p>
                  )}
                </div>

                {/* Payment Information */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    Payment
                  </h4>
                  <p className="text-lg font-bold text-gray-900">
                    ৳{booking.staff.rate}
                  </p>
                  <p className="text-xs text-gray-500 font-mono">
                    {booking.trx_id}
                  </p>
                </div>

                {/* Service Details */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    Service Details
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {booking.service.details}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentHistory;
