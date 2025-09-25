import React, { useState, useMemo } from "react";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/Home/HeroSection";
import useAuth from "../../hooks/useAuth";

const Home = () => {
  const { guides } = useAuth(); // removed user
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter guides for search dropdown (by title, case-insensitive, partial match)
  const filteredGuides = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return guides.filter((guide) =>
      guide.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, guides]);

  // Group guides by category for main display
  const guidesByCategory =
    guides && guides.length > 0
      ? guides.reduce((acc, guide) => {
          const cat = guide.category || "Uncategorized";
          if (!acc[cat]) acc[cat] = [];
          acc[cat].push(guide);
          return acc;
        }, {})
      : {};

  const getSkillLevelColor = (skillLevel) => {
    switch (skillLevel?.toLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-800 border-green-200";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "advanced":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Open modal for selected guide
  const openGuideModal = (guide) => {
    setSelectedGuide(guide);
    document.body.style.overflow = "hidden";
  };
  const closeGuideModal = () => {
    setSelectedGuide(null);
    document.body.style.overflow = "unset";
  };

  // Handle search selection from HeroSection
  const handleGuideSelect = (guide) => {
    openGuideModal(guide);
    setSearchQuery("");
    setShowDropdown(false);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection
        guides={guides}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filteredGuides={filteredGuides}
        showDropdown={showDropdown}
        setShowDropdown={setShowDropdown}
        onGuideSelect={handleGuideSelect}
      />
      {/* Guides Grid by Category (only if not searching) */}
      {!searchQuery && (
        <div className="mt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 pb-16">
          {Object.keys(guidesByCategory).length > 0 ? (
            Object.entries(guidesByCategory).map(([category, guidesArr]) => {
              const isExpanded = expandedCategories[category];
              const visibleGuides = isExpanded
                ? guidesArr
                : guidesArr.slice(0, 4);
              return (
                <div key={category} className="space-y-6">
                  {/* Category Header */}
                  <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-2">
                      {category}
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
                  </div>
                  {/* Guides Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {visibleGuides.map((guide) => (
                      <div
                        key={guide._id || guide.title}
                        className="group relative bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer"
                        onClick={() => openGuideModal(guide)}
                      >
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        {/* Content */}
                        <div className="relative p-6 space-y-4">
                          {/* Title */}
                          <h3 className="font-bold text-xl text-slate-800 group-hover:text-blue-700 transition-colors duration-300 line-clamp-2">
                            {guide.title}
                          </h3>
                          {/* Skill Level Badge */}
                          <div className="flex items-center justify-between">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold border ${getSkillLevelColor(
                                guide.skillLevel
                              )}`}
                            >
                              {guide.skillLevel || "Not Specified"}
                            </span>
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                              <svg
                                className="w-4 h-4 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                />
                              </svg>
                            </div>
                          </div>
                          {/* First line of content */}
                          <p className="text-sm text-slate-600 leading-relaxed line-clamp-1">
                            {(guide.content || "No content available.")
                              .split(/\r?\n/)[0]
                              .slice(0, 80)}
                          </p>
                          {/* View Details Button */}
                          <div className="w-full bg-gradient-to-r from-blue-500 to-purple-600 group-hover:from-blue-600 group-hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-lg flex items-center justify-center space-x-2">
                            <span className="text-white">View Details</span>
                            <svg
                              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 7l5 5-5 5M6 12h12"
                              />
                            </svg>
                          </div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-xl group-hover:from-blue-400/30 group-hover:to-purple-500/30 transition-all duration-500"></div>
                        <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-tr from-purple-400/20 to-blue-500/20 rounded-full blur-lg group-hover:from-purple-400/30 group-hover:to-blue-500/30 transition-all duration-500"></div>
                      </div>
                    ))}
                  </div>
                  {/* Show More / Show Less Button */}
                  {guidesArr.length > 4 && (
                    <div className="flex justify-center mt-4">
                      <button
                        className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold shadow hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                        onClick={() =>
                          setExpandedCategories((prev) => ({
                            ...prev,
                            [category]: !isExpanded,
                          }))
                        }
                      >
                        {isExpanded ? "Show Less" : "Show More"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-12 h-12 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">
                No Guides Available
              </h3>
              <p className="text-slate-500">
                Check back later for new learning guides!
              </p>
            </div>
          )}
        </div>
      )}
      {/* Modal Popup for Guide Details */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with blur effect */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity duration-300"
            onClick={closeGuideModal}
          ></div>
          {/* Modal Content */}
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4 flex items-center justify-start">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white truncate max-w-md">
                    {selectedGuide.title}
                  </h2>
                  <p className="text-blue-100 text-sm">
                    {selectedGuide.category || "Uncategorized"}
                  </p>
                </div>
              </div>
            </div>
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)] custom-scrollbar flex-1">
              {/* Skill Level and Meta Info */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold border ${getSkillLevelColor(
                    selectedGuide.skillLevel
                  )}`}
                >
                  {selectedGuide.skillLevel || "Not Specified"}
                </span>
                <div className="flex items-center text-slate-600 text-sm">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              {/* Main Content Section */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                  Guide Content
                </h3>
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 p-6 rounded-xl border border-slate-200/50">
                  {/* Optional Image - Only render if image exists */}
                  {selectedGuide.image && (
                    <div className="mb-4">
                      <img
                        src={selectedGuide.image}
                        alt={selectedGuide.title}
                        className="w-full max-w-md mx-auto rounded-lg shadow-md object-cover"
                        onError={(e) => {
                          // Hide image if it fails to load
                          e.target.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                  <div className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {selectedGuide.content ||
                      "No detailed content available for this guide."}
                  </div>
                </div>
              </div>
              {/* Centered Close Button */}
              <div className="flex justify-center pt-4 border-t border-slate-200">
                <button
                  onClick={closeGuideModal}
                  className="bg-gradient-to-r from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Close Guide
                </button>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-tr from-purple-400/20 to-blue-500/20 rounded-full blur-xl"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
