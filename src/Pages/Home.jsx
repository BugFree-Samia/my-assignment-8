import { Link } from "react-router";
import AppsData from "./App/App";
import download from "./../../public/assets/icon-downloads.png";
import rating from "./../../public/assets/icon-ratings.png";

const formatDownloads = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num;
};

const Home = () => {
  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2 mt-8 sm:mt-10 text-center">
        Trending Apps
      </h1>
      <p className="text-base sm:text-xl mb-8 sm:mb-10 text-[#627382] text-center">
        Explore All Trending Apps on the Market developed by us
      </p>

      {/*  Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {AppsData?.slice(0, 8).map((app, index) => (
          <Link key={index} to={`/app/${app.id}`}>
            <div className="border p-4 sm:p-5 rounded-xl shadow-sm hover:shadow-md transition bg-white">
              <img
                src={app.image || "https://via.placeholder.com/400x250"}
                alt={app.title}
                className="w-full h-44 sm:h-48 object-cover rounded-md mb-3"
              />
              <h3 className="text-lg sm:text-xl font-semibold">{app.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{app.companyName}</p>

              <div className="flex justify-between items-center text-sm">
                {/* Downloads */}
                <div className="flex items-center gap-2 bg-emerald-100 text-green-700 font-medium px-2 py-1 rounded-md">
                  <img className="w-4" src={download} alt="downloads" />
                  {formatDownloads(app.downloads)}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 bg-orange-100 text-orange-500 font-medium px-2 py-1 rounded-md">
                  <img className="w-4" src={rating} alt="rating" />
                  {app.ratingAvg}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Center Button */}
      <div className="mt-10 sm:mt-12 flex justify-center">
        <Link
          to="/app"
          className="btn bg-gradient-to-r from-purple-500 to-indigo-500 text-white border-none hover:opacity-90"
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
