import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";

const StaffPaymentHistory = () => {
  const { user } = useAuth();
  const [staffBookings, setStaffBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaffBookings = async () => {
      if (!user?.email) return;
      try {
        const response = await fetch(
          `http://localhost:5000/bookings/staff/${user.email}`
        );
        const result = await response.json();
        if (result.status && Array.isArray(result.bookings)) {
          setStaffBookings(result.bookings);
        } else {
          setStaffBookings([]);
        }
      } catch (err) {
        setStaffBookings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStaffBookings();
  }, [user?.email]);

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
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount) => {
    return `৳${amount ?? 0}`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center text-gray-500">
        Loading payment history...
      </div>
    );
  }

  if (!staffBookings || staffBookings.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <div className="text-gray-400 mb-4">
          <span className="text-4xl">💸</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Payments Received Yet
        </h3>
        <p className="text-gray-500">You haven't received any payments yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Staff Payment History
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trx ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {staffBookings.map((booking) => (
                <tr
                  key={booking._id}
                  className="hover:bg-gray-50 transition-all"
                >
                  <td className="px-4 py-3 text-sm text-gray-900">
                    {formatDate(booking.date)}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 font-mono">
                    {booking.trx_id || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-semibold">
                    {booking.name || booking.email}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {booking.service?.name || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-green-700 font-bold">
                    {formatCurrency(booking.staff?.rate)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {booking.status
                        ? booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)
                        : "N/A"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffPaymentHistory;
