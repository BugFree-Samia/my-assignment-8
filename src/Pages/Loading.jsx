// src/components/Loading.jsx
import React from 'react';
import logo from './../../public/assets/logo.png'; // Adjust path as needed

const Loading = ({ message = "Loading..." }) => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-80 flex flex-col items-center justify-center z-50">
      <div className="text-center">
        <img 
          className="w-16 h-16 animate-spin mx-auto mb-4" 
          src={logo} 
          alt="Loading" 
        />
        <p className="text-blue-500 text-lg font-medium">{message}</p>
      </div>
    </div>
  );
};

// Inline loading for smaller areas
export const InlineLoading = ({ message = "Loading..." }) => {
  return (
    <div className="flex items-center justify-center py-8">
      <img 
        className="w-8 h-8 animate-spin mr-3" 
        src={logo} 
        alt="Loading" 
      />
      <p className="text-blue-500">{message}</p>
    </div>
  );
};

export default Loading;