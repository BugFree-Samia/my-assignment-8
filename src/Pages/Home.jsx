import { Link } from "react-router"; 
import { useState, useEffect } from "react"; 
import AppsData from "./App/AppsData";
import download from "./../../public/assets/icon-downloads.png"
import rating from "./../../public/assets/icon-ratings.png"
import Loading from "../Pages/Loading";

const formatDownloads = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num;
};

const Home = () => {
    const [isNavigating, setIsNavigating] = useState(false);
    const [navigatingTo, setNavigatingTo] = useState('');
    const [isLoading, setIsLoading] = useState(true); 

    
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    const handleNavigation = (path) => {
        setIsNavigating(true);
        setNavigatingTo(path);
        
        setTimeout(() => {
            setIsNavigating(false);
        }, 1500);
    };

    //Step 1: Initial loading show korbe
    if (isLoading) {
        return <Loading message="Loading....." />;
    }

    // Step 2: Navigation loading show korbe
    if (isNavigating) {
        let message = "Loading...";
        if (navigatingTo.includes('/app/')) {
            message = "Opening app details...";
        } else if (navigatingTo === '/app') {
            message = "Loading all apps...";
        }
        return <Loading message={message} />;
    }

    return (
        <div className="p-4 sm:p-6 max-w-7xl mx-auto">
            {/* Title Section */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 mt-6 sm:mt-10 text-center text-gray-800">
                Trending Apps
            </h1>
            <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 text-[#627382] text-center">
                Explore All Trending Apps on the Market developed by us
            </p>

            {/* Apps Grid - Responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {AppsData?.slice(0, 8).map((app) => (
                    <Link 
                        key={app.id} 
                        to={`/app/${app.id}`}
                        onClick={() => handleNavigation(`/app/${app.id}`)}
                        className="border p-4 sm:p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 bg-white block"
                    >
                        <img
                            src={app.image || "https://via.placeholder.com/400x250"}
                            alt={app.title}
                            className="w-full h-40 sm:h-48 object-cover rounded-md mb-3"
                        />
                        
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-1">
                            {app.title}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-1">
                            {app.companyName}
                        </p>

                        <div className="flex justify-between items-center">
                            {/* Downloads */}
                            <div className="flex items-center gap-1 sm:gap-2 bg-emerald-100 text-green-700 text-xs sm:text-sm font-medium px-2 py-1 rounded-md">
                                <img className="w-3 sm:w-4" src={download} alt="downloads" />
                                {formatDownloads(app.downloads)}
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-1 bg-orange-100 text-orange-500 text-xs sm:text-sm font-medium px-2 py-1 rounded-md">
                                <img className="w-3 sm:w-4" src={rating} alt="rating" />
                                {app.ratingAvg}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Show All Button */}
            <div className="mt-8 sm:mt-12 flex justify-center items-center w-full">
                <Link 
                    to="/app" 
                    onClick={() => handleNavigation('/app')}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-200 shadow-lg text-center"
                >
                    Show All Apps
                </Link>
            </div>

            {(!AppsData || AppsData.length === 0) && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No trending apps available at the moment.</p>
                </div>
            )}
        </div>
    );
};

export default Home;