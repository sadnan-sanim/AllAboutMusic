import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";

const LOCAL_STORAGE_KEY = "staff_reviews_demo";

const StaffReview = ({ staff }) => {
  const { user } = useAuth();
  // Load reviews from localStorage or use default demo reviews
  const getInitialReviews = () => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    // Default demo reviews (can be empty or prefilled)
    return [];
  };

  const [allReviews, setAllReviews] = useState(getInitialReviews);
  const [formData, setFormData] = useState({
    comment: "",
    star: 5,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter reviews for current staff
  const staffReviews = allReviews.filter(
    (review) => review.staffName === staff.name
  );

  // Calculate average rating for current staff
  const averageRating =
    staffReviews.length > 0
      ? (
          staffReviews.reduce((sum, review) => sum + Number(review.star), 0) /
          staffReviews.length
        ).toFixed(1)
      : "0.0";

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(allReviews));
  }, [allReviews]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.comment.trim()) {
      toast.error("Please enter your review comment.");
      return;
    }
    if (!user || !user.name) {
      toast.error("You must be logged in to post a review.");
      return;
    }
    setIsSubmitting(true);
    // Create new review
    const newReview = {
      id: Date.now(),
      customerName: user.name,
      staffName: staff.name,
      comment: formData.comment.trim(),
      star: Number(formData.star),
      date: new Date().toISOString().split("T")[0],
    };
    setAllReviews((prev) => [newReview, ...prev]);
    setFormData({ comment: "", star: 5 });
    setIsSubmitting(false);
    toast.success("Review submitted!", { autoClose: 2000 });
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      {/* Rating Summary */}
      <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">
              Customer Reviews for {staff.name}
            </h3>
            <div className="flex items-center mt-2">
              <span className="text-xl font-semibold text-gray-700">
                {averageRating} ({staffReviews.length} review
                {staffReviews.length !== 1 ? "s" : ""})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Review Form */}
      <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 mb-6">
        <h4 className="text-xl font-bold text-gray-800 mb-4">Leave a Review</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name field removed, use user.name automatically */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating (1-5)
            </label>
            <input
              type="number"
              name="star"
              min="1"
              max="5"
              value={formData.star}
              onChange={handleInputChange}
              className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Review
            </label>
            <textarea
              name="comment"
              value={formData.comment}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
              placeholder="Share your experience with this technician..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        <h4 className="text-xl font-bold text-gray-800">All Reviews</h4>
        {staffReviews.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 text-center">
            <p className="text-gray-500">
              No reviews yet. Be the first to leave a review!
            </p>
          </div>
        ) : (
          staffReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h5 className="font-semibold text-gray-800">
                    {review.customerName}
                  </h5>
                  <p className="text-sm text-gray-500">
                    {formatDate(review.date)}
                  </p>
                </div>
                <div className="text-lg font-bold text-yellow-500">
                  {review.star} / 5
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StaffReview;
