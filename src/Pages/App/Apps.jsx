import React, { useState, useEffect } from "react";
import { Link } from "react-router"; 
import AppsData from "./AppsData";
import download from "./../../../public/assets/icon-downloads.png";
import rating from "./../../../public/assets/icon-ratings.png";
import Loading, { InlineLoading } from "../Loading";

// Helper function to format download numbers
const formatDownloads = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num;
};

const Apps = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredApps, setFilteredApps] = useState(AppsData);
  const [isSearching, setIsSearching] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [navigatingTo, setNavigatingTo] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer); 
  }, []); 

  // Search operation with loading
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredApps(AppsData);
      return;
    }

    setIsSearching(true);
    
    
    const searchTimer = setTimeout(() => {
      const filtered = AppsData.filter(app =>
        app.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredApps(filtered);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [searchTerm]);

  const handleNavigation = (path) => {
    setIsNavigating(true);
    setNavigatingTo(path);
    
    
    setTimeout(() => {
           setIsNavigating(false);
    }, 1000);
  };

  //  Loading show korbe
  if (isLoading) {
    return <Loading message="Loading your apps..." />;
  }

  // Navigation loading show korbe
  if (isNavigating) {
    let message = "Loading...";
    if (navigatingTo.includes('/app/')) {
      message = "Opening app details...";
    }
    return <Loading message={message} />;
  }

  // Function to clear search and show all apps
  const handleShowAll = () => {
    setSearchTerm("");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-2 mt-10 text-center text-gray-800">
        Our All Applications
      </h1>
      <p className="text-base sm:text-lg text-[#627382] mb-10 text-center">
        Explore all apps on the market developed by us. We code for millions.
      </p>

      {/* Header Row with count + search */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-700">
          Apps Found: {isSearching ? "..." : filteredApps.length}
        </h1>

        <div className="relative w-full sm:w-80">
          <svg
            className="absolute left-3 top-3 h-5 w-5 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35m1.1-5.4A7.25 7.25 0 1110.75 3a7.25 7.25 0 017.25 7.25z"
            />
          </svg>
          <input
            type="search"
            placeholder="Search apps..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          {/* Loading indicator in search */}
          {isSearching && (
            <div className="absolute right-3 top-2">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          {/* Clear search button */}
          {searchTerm && !isSearching && (
            <button
              onClick={handleShowAll}
              className="absolute right-3 top-2 text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* App Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isSearching ? (
          // Show loading during search
          <div className="col-span-full">
            <InlineLoading message="Searching apps..." />
          </div>
        ) : filteredApps.length > 0 ? (
          // Show filtered apps
          filteredApps.map((app) => (
            <Link 
              key={app.id} 
              to={`/app/${app.id}`}
              onClick={() => handleNavigation(`/app/${app.id}`)}
              className="border p-5 rounded-xl shadow-sm hover:shadow-md transition bg-white block"
            >
              <img
                src={app.image || "https://via.placeholder.com/400x250"}
                alt={app.title}
                className="w-full h-48 object-cover rounded-md mb-3"
              />
              
              <h3 className="text-lg font-semibold">{app.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{app.companyName}</p>

              <div className="flex justify-between items-center">
                {/* Downloads */}
                <div className="flex items-center gap-2 bg-emerald-100 text-green-700 text-sm font-medium px-2 py-1 rounded-md">
                  <img className="w-4" src={download} alt="downloads" />
                  {formatDownloads(app.downloads)}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 bg-orange-100 text-orange-500 text-sm font-medium px-2 py-1 rounded-md">
                  <img className="w-4" src={rating} alt="rating" />
                  {app.ratingAvg}
                </div>
              </div>
            </Link>
          ))
        ) : (
          // No results found
          <div className="col-span-full text-center py-12">
            <div className="text-gray-500 text-3xl font-medium mb-4">
              No App Found
            </div>
            <p className="text-gray-400 text-lg mb-8">
              No apps match your search "<span className="font-semibold">{searchTerm}</span>"
            </p>
            
            <div className="mt-8 flex justify-center items-center w-full">
              <button 
                onClick={handleShowAll}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-200 shadow-lg"
              >
                Show All Apps
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;