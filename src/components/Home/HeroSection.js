import React, { useState, useEffect, useRef } from "react";

const HeroSection = ({ guides, onGuideSelect, onSearchStateChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredGuides, setFilteredGuides] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  // Filter guides based on search query
  useEffect(() => {
    if (searchQuery.trim().length > 0 && guides) {
      const filtered = guides.filter(
        (guide) =>
          (guide.title && guide.title.includes(searchQuery)) ||
          (guide.category && guide.category.includes(searchQuery)) ||
          (guide.skillLevel && guide.skillLevel.includes(searchQuery))
      );
      setFilteredGuides(filtered.slice(0, 8)); // Limit to 8 results
      setShowDropdown(filtered.length > 0);
      setSelectedIndex(-1);
    } else {
      setFilteredGuides([]);
      setShowDropdown(false);
      setSelectedIndex(-1);
    }

    // Notify parent component about search state
    onSearchStateChange?.(searchQuery.length > 0);
  }, [searchQuery, guides, onSearchStateChange]);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showDropdown || filteredGuides.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredGuides.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && filteredGuides[selectedIndex]) {
          handleGuideSelect(filteredGuides[selectedIndex]);
        }
        break;
      case "Escape":
        setShowDropdown(false);
        setSelectedIndex(-1);
        searchRef.current?.blur();
        break;
      default:
        // do nothing
        break;
    }
  };

  const handleGuideSelect = (guide) => {
    onGuideSelect(guide);
    setSearchQuery("");
    setShowDropdown(false);
    setSelectedIndex(-1);
    searchRef.current?.blur();
  };

  const getSkillLevelColor = (skillLevel) => {
    switch (skillLevel?.toLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-700 border-green-200";
      case "intermediate":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "advanced":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const highlightMatch = (text, query) => {
    if (!text) return "";
    if (!query.trim()) return text;

    const regex = new RegExp(
      `(${query.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")})`,
      "gi"
    );
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <span
          key={index}
          className="bg-yellow-200 text-yellow-900 font-semibold"
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <section className="flex items-center justify-center bg-hero-bg bg-center bg-no-repeat bg-cover h-[450px] w-full px-4">
      <div className="text-left max-w-2xl w-full space-y-6">
        <div>
          <h1 className="text-white text-5xl md:text-6xl font-bold leading-tight">
            All Your Music Needs
          </h1>
          <h2 className="text-white text-xl md:text-2xl font-medium mt-2">
            In One Place
          </h2>
          <p className="text-white py-2">
            Repair your instruments, get quick guides and book repairs.
          </p>
        </div>

        {/* Search Container */}
        <div className="relative" ref={searchRef}>
          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                if (searchQuery.trim() && filteredGuides.length > 0) {
                  setShowDropdown(true);
                }
              }}
              className="w-full md:w-96 p-3 pl-12 pr-12 rounded-lg text-gray-800 placeholder-gray-500 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              placeholder="Search for guides"
            />

            {/* Search Icon */}
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Clear Button */}
          </div>

          {/* Search Results Dropdown */}
          {showDropdown && (
            <div
              ref={dropdownRef}
              className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/20 max-h-96 overflow-y-auto z-50 animate-in slide-in-from-top-2 duration-200"
            >
              {filteredGuides.length > 0 ? (
                <>
                  <div className="px-4 py-3 border-b border-gray-200/50">
                    <p className="text-sm text-gray-600 font-medium">
                      Found {filteredGuides.length} guide
                      {filteredGuides.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  {filteredGuides.map((guide, index) => (
                    <div
                      key={guide._id || guide.title}
                      onClick={() => handleGuideSelect(guide)}
                      className={`p-4 cursor-pointer border-b border-gray-100/50 last:border-b-0 transition-all duration-200 ${
                        index === selectedIndex
                          ? "bg-blue-50/80 border-l-4 border-l-blue-500"
                          : "hover:bg-gray-50/80"
                      }`}
                    >
                      <div className="flex items-start justify-between space-x-3">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-base font-semibold text-gray-900 truncate">
                            {highlightMatch(guide.title, searchQuery)}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">
                            {guide.category || "Uncategorized"}
                          </p>
                          {guide.content && (
                            <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                              {guide.content.split(/\r?\n/)[0].slice(0, 100)}...
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium border ${getSkillLevelColor(
                              guide.skillLevel
                            )}`}
                          >
                            {guide.skillLevel || "N/A"}
                          </span>
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-white"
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
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-6 h-6 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-500 text-sm">
                    No guides found for "{searchQuery}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Search Instructions */}
        {searchQuery.trim().length > 0 && (
          <div className="text-sm">
            <p className="text-gray-100">
              Use ↑↓ arrows to navigate, Enter to select
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
