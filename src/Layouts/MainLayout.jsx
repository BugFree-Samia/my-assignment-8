// src/Layouts/MainLayout.jsx
import { Outlet, useNavigation, useLocation } from 'react-router';
import Navbar from '../Components/Navbar';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import Loading from '../Pages/Loading';

const MainLayout = () => {
  const navigation = useNavigation();
  const location = useLocation();
  
  // Check if current page is home page
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      
      {/* Show Banner only on home page */}
      {isHomePage && <Banner />}

      <main className="flex-grow relative">
        {/* Show loading during page navigation */}
        {navigation.state === 'loading' && <Loading message="Loading page..." />}
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default MainLayout;