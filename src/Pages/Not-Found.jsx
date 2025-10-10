import React from 'react';
import { useNavigate } from 'react-router';

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
   
    navigate(-1); 
  
  };

  return (
    
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4">
      
    
      <div className="w-full max-w-sm md:max-w-md lg:max-w-lg mb-8">
        {/* Placeholder for the 404 Illustration (Apni ekhane apnar .png image link use korte paren) */}
        {/* For now, we use a simple placeholder div */}
        <div className=" flex items-center justify-center mt-35 w-115">
             
            <img src="./../../public/assets/App-Error.png" alt="404 Page Not Found" className="w-full h-full object-contain" /> 
       
        </div>
      </div>

      {/* --- Text Section --- */}
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
        Oops, page not found!
      </h1>

      <p className="text-md sm:text-lg text-gray-600 mb-8 max-w-md">
        The page you are looking for is not available.
      </p>

      {/* --- Go Back Button --- */}
      <button
        onClick={handleGoBack}
        className="
          px-8 py-3 rounded-md 
          bg-purple-600 text-white 
          font-semibold text-lg
          transition-colors duration-200 
          hover:bg-purple-700 
          focus:outline-none focus:ring-4 focus:ring-purple-300
          
          /* Responsive padding/size */
          sm:px-10 sm:py-4
        "
      >
        Go Back!
      </button>

    </div>
  );
};

export default NotFound;