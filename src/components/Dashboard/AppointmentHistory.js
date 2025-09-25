import React from "react";
import useAuth from "../../hooks/useAuth";

const AppointmentHistory = () => {
  const { bookingsByEmail } = useAuth();
  const bookings = Array.isArray(bookingsByEmail) ? bookingsByEmail : [];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "-";
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (!bookings || bookings.length === 0) {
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
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Appointments Found
        </h3>
        <p className="text-gray-500">
          You haven't booked any appointments yet.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Appointment History
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Service
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Technician
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Slot
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {bookings.map((booking) => (
              <tr key={booking._id} className="hover:bg-gray-50 transition-all">
                <td className="px-4 py-3 text-sm text-gray-900">
                  {formatDate(booking.date)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 font-mono">
                  {booking.service?.name}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 font-semibold flex items-center space-x-2">
                  {booking.staff?.image ? (
                    <img
                      src={booking.staff.image}
                      alt={booking.staff.name}
                      className="w-7 h-7 rounded-full object-cover border"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/28x28?text=Staff";
                      }}
                    />
                  ) : (
                    <span className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
                      {booking.staff?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span>{booking.staff?.name}</span>
                </td>
                <td className="px-4 py-3 text-sm text-blue-700 font-medium">
                  {booking.slot?.label}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <span className="bg-gray-100 px-2 py-1 rounded-lg border border-gray-200">
                    {formatTime(booking.slot?.start_time)} -{" "}
                    {formatTime(booking.slot?.end_time)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentHistory;
