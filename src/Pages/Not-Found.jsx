import React from 'react';
import { useNavigate } from 'react-router';

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1); 
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 sm:p-6 lg:p-8">
      
      {/* Image Section - Responsive */}
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md mb-6 sm:mb-8">
        <div className="flex items-center justify-center">
          <img 
            src="https://i.ibb.co.com/5zxJ8D5/App-Error.png" 
            alt="404 Page Not Found" 
            className="w-64 h-48 sm:w-80 sm:h-60 md:w-96 md:h-72 object-contain" 
          /> 
        </div>
      </div>

      {/* Text Section - Responsive */}
      <div className="max-w-md sm:max-w-lg md:max-w-xl px-4">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
          Oops, page not found!
        </h1>

        <p className="text-sm sm:text-md md:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
          The page you are looking for is not available.
        </p>
      </div>

      {/* Button - Responsive */}
      <button
        onClick={handleGoBack}
        className="
          px-6 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-4 
          rounded-md 
          bg-purple-600 text-white 
          font-semibold text-base sm:text-lg md:text-xl
          transition-colors duration-200 
          hover:bg-purple-700 
          focus:outline-none focus:ring-4 focus:ring-purple-300
          transform hover:scale-105 active:scale-95
          shadow-lg hover:shadow-xl
        "
      >
        Go Back!
      </button>

    </div>
  );
};

export default NotFound;