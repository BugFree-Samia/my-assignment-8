// src/pages/Installation.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import toast, { Toaster } from 'react-hot-toast';
import Loading from '../Pages/Loading'; // Loading import করুন

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState('high-low');
  const [isLoading, setIsLoading] = useState(true); // Step 1: Loading state add
  const [isNavigating, setIsNavigating] = useState(false); // Step 3: Navigation loading

  // Load installed apps from localStorage
  useEffect(() => {
    const savedApps = localStorage.getItem('installedApps');
    if (savedApps) {
      setInstalledApps(JSON.parse(savedApps));
    }
    // Loading delay add
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  // Step 1: Loading show korbe
  if (isLoading) {
    return <Loading message="Loading your installed apps..." />;
  }

  // Step 3: Navigation loading show korbe
  if (isNavigating) {
    return <Loading message="Navigating to apps..." />;
  }

  // Sort apps based on selected order
  const sortedApps = [...installedApps].sort((a, b) => {
    if (sortOrder === 'high-low') {
      return b.downloads - a.downloads;
    } else {
      return a.downloads - b.downloads;
    }
  });

  // Uninstall app function
  const handleUninstall = (appId, appTitle) => {
    const updatedApps = installedApps.filter(app => app.id !== appId);
    setInstalledApps(updatedApps);
    localStorage.setItem('installedApps', JSON.stringify(updatedApps));
    
    toast.success(`${appTitle} uninstalled successfully!`, {
      style: { 
        borderRadius: '8px', 
        background: '#EF4444', 
        color: '#fff',
        padding: '12px 16px',
        fontSize: '14px'
      },
      duration: 3000,
    });
  };

  // Handle sort change
  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Installed Apps
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-8">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {/* Stats and Sort Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          {/* Apps Count */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-gray-800">
              {sortedApps.length} Apps Found
            </h2>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-gray-700 font-medium text-sm">
              Sort By Downloads:
            </label>
            <select
              id="sort"
              value={sortOrder}
              onChange={handleSortChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm text-sm"
            >
              <option value="high-low">High - Low</option>
              <option value="low-high">Low - High</option>
            </select>
          </div>
        </div>

        {/* Apps List */}
        {sortedApps.length > 0 ? (
          <div className="space-y-6">
            {sortedApps.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  
                  {/* App Info - Left Side */}
                  <div className="flex items-start gap-4 flex-1">
                    {/* App Icon */}
                    <div className="w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 border-gray-300 shadow-md">
                      <img
                        src={app.image}
                        alt={app.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* App Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {app.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {app.description}
                      </p>
                      
                      {/* App Stats */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
                        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                          <span className="font-semibold">SM</span>
                        </div>
                        <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                          <span className="font-semibold">{app.size} MB</span>
                        </div>
                        <div className="flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full">
                          <span className="font-semibold">{app.downloads >= 1000000 
                            ? (app.downloads / 1000000).toFixed(1) + 'M' 
                            : (app.downloads / 1000).toFixed(1) + 'K'} DL</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Uninstall Button - Right Side */}
                  <button
                    onClick={() => handleUninstall(app.id, app.title)}
                    className="px-8 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm whitespace-nowrap"
                  >
                    Uninstall
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-200">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">📱</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                No Apps Installed
              </h3>
              <p className="text-gray-600 mb-8">
                You haven't installed any apps yet. Install apps from the Apps page to see them here!
              </p>
              {/* Step 3: Navigation loading add */}
              <Link
                to="/app"
                onClick={() => setIsNavigating(true)}
                className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
              >
                Browse Apps
              </Link>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="my-12 border-t border-gray-300"></div>

        {/* Footer Section */}
        <div className="text-center space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Hello.IO
            </h3>
          </div>
          
          <div className="text-gray-500 text-sm">
            <p>Copyright © 2005 - All right reserved</p>
          </div>
        </div>
      </div>
      
      <Toaster 
        position="bottom-center" 
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
};

export default Installation;