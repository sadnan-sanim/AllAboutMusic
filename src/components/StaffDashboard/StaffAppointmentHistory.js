import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";

const StaffAppointmentHistory = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user?.email) return;
      try {
        const response = await fetch(
          `http://localhost:5000/bookings/staff/${user.email}`
        );
        const result = await response.json();
        if (result.status && Array.isArray(result.bookings)) {
          setAppointments(result.bookings);
        } else {
          setAppointments([]);
        }
      } catch (err) {
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, [user?.email]);

  const formatCurrency = (amount) => `৳${amount ?? 0}`;

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center text-gray-500">
        Loading appointment history...
      </div>
    );
  }

  if (!appointments || appointments.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <div className="text-gray-400 mb-4">
          <span className="text-4xl">📅</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Appointments Found
        </h3>
        <p className="text-gray-500">You have no appointments yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Staff Appointments
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trx ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Staff
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {appointments.map((booking) => (
                <tr
                  key={booking._id}
                  className="hover:bg-gray-50 transition-all"
                >
                  <td className="px-4 py-3 text-sm text-gray-700 font-mono">
                    {booking.trx_id || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-semibold">
                    {booking.name || booking.email}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {booking.staff?.name || user.name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {booking.service?.name || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-green-700 font-bold">
                    {formatCurrency(booking.staff?.rate)}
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

export default StaffAppointmentHistory;
