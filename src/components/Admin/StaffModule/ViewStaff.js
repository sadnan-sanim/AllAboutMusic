import React, { useEffect, useState } from "react";

const ViewStaff = () => {
  const [staffs, setStaffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStaffs = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("http://localhost:5000/staffs");
        const data = await res.json();
        if (res.ok && data.status) {
          setStaffs(data.staffs || []);
        } else {
          setError(data.message || "Failed to fetch staff list");
        }
      } catch (err) {
        setError("Error fetching staff list");
      } finally {
        setLoading(false);
      }
    };
    fetchStaffs();
  }, []);

  return (
    <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        All Staff Members
      </h3>
      {loading ? (
        <div className="text-gray-600">Loading staff...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : staffs.length === 0 ? (
        <div className="text-gray-600">No staff found.</div>
      ) : (
        <div className="overflow-auto max-h-[60vh]">
          <table className="min-w-full border">
            <thead className="bg-sky-700 text-white">
              <tr>
                <th className="p-3 text-left text-sm font-medium">#</th>
                <th className="p-3 text-left text-sm font-medium">Name</th>
                <th className="p-3 text-left text-sm font-medium">Email</th>
                <th className="p-3 text-left text-sm font-medium">Services</th>
                <th className="p-3 text-left text-sm font-medium">Rate</th>
                <th className="p-3 text-left text-sm font-medium">Location</th>
              </tr>
            </thead>
            <tbody>
              {staffs.map((staff, idx) => {
                const key = staff._id
                  ? staff._id.toString()
                  : staff.email
                  ? staff.email
                  : idx;
                return (
                  <tr
                    key={key}
                    className="odd:bg-gray-100 even:bg-white border-b"
                  >
                    <td className="p-3 text-sm">{idx + 1}</td>
                    <td className="p-3 text-sm font-medium text-gray-800">
                      {staff.name}
                    </td>
                    <td className="p-3 text-sm text-gray-700">{staff.email}</td>
                    <td className="p-3 text-sm text-gray-700">
                      {Array.isArray(staff.services)
                        ? staff.services.join(", ")
                        : staff.services}
                    </td>
                    <td className="p-3 text-sm text-gray-700">{staff.rate}</td>
                    <td className="p-3 text-sm text-gray-700">
                      {staff.location}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewStaff;
