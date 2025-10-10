import React from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Banner from '../Components/Banner'; 

const MainLayout = () => {
  const location = useLocation();

  // Condition to check if the current path is the Home page ("/")
  const isHomePage = location.pathname === '/'; 

  return (
    <div>
      {/* 1. Navbar will ALWAYS render at the top */}
      <Navbar />

      {/* 2. Banner will ONLY render if it's the Home Page */}
      {isHomePage && <Banner />} 
      
      {/* 3. Outlet will render the main content of the current page (Home, Apps, Installation, etc.) */}
      <div className="min-h-screen">
          <Outlet />
      </div>

      {/* 4. Footer will ALWAYS render at the bottom */}
      <Footer />
    </div>
  );
};

export default MainLayout;