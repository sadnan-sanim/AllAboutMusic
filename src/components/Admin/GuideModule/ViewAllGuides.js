import React, { useEffect, useState } from "react";

const ViewAllGuides = () => {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchGuides = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("http://localhost:5000/guides");
        const data = await res.json();
        if (res.ok && data.status) {
          setGuides(data.guides || []);
        } else {
          setError(data.message || "Failed to fetch guides");
        }
      } catch (err) {
        setError("Error fetching guides");
      } finally {
        setLoading(false);
      }
    };
    fetchGuides();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this guide?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`http://localhost:5000/guide/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.status) {
        setGuides((prev) => prev.filter((g) => g._id !== id));
      } else {
        alert(data.message || "Failed to delete guide");
      }
    } catch (err) {
      alert("Error deleting guide");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg border border-gray-200 ">
      {loading ? (
        <div className="text-gray-600">Loading guides...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : guides.length === 0 ? (
        <div className="text-gray-600">No guides found.</div>
      ) : (
        <div className="overflow-auto max-h-[60vh] border rounded-lg">
          <table className="min-w-full border">
            <thead className="bg-sky-700 text-white">
              <tr>
                <th className="p-3 text-left text-sm font-medium">#</th>
                <th className="p-3 text-left text-sm font-medium">Title</th>
                <th className="p-3 text-left text-sm font-medium">Category</th>
                <th className="p-3 text-left text-sm font-medium">
                  Skill Level
                </th>
                <th className="p-3 text-left text-sm font-medium">Content</th>
                <th className="p-3 text-left text-sm font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {guides.map((guide, idx) => (
                <tr
                  key={guide._id || idx}
                  className="odd:bg-gray-100 even:bg-white border-b"
                >
                  <td className="p-3 text-sm">{idx + 1}</td>
                  <td className="p-3 text-sm font-medium text-gray-800">
                    {guide.title}
                  </td>
                  <td className="p-3 text-sm text-gray-700">
                    {guide.category}
                  </td>
                  <td className="p-3 text-sm text-gray-700 capitalize">
                    {guide.skillLevel}
                  </td>
                  <td
                    className="p-3 text-sm text-gray-700 max-w-xs truncate whitespace-nowrap"
                    title={guide.content}
                  >
                    {guide.content}
                  </td>
                  <td className="p-3 text-sm">
                    <button
                      onClick={() => handleDelete(guide._id)}
                      disabled={deletingId === guide._id}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition disabled:opacity-60"
                    >
                      {deletingId === guide._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewAllGuides;
