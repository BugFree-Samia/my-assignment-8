// import { useState } from "react";
import AppsData from "./App";
import logo from "./../../../public/assets/logo.png"
import download from "./../../../public/assets/icon-downloads.png"
import rating from "./../../../public/assets/icon-ratings.png"
import { Link } from "react-router";

const Apps = () => {
  // const [loading, setLoading] = useState(false)

  if (AppsData.length < 1) {
    <div className=" flex justify-center items-center">
      <img className="w-10 text-center animate-spin" src={logo} alt="" />
      <p className="text-blue-500">Loading...</p>
    </div>
  }




  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Apps</h1>
      <h1 className="text-2xl font-bold mb-4">Total App {}</h1>


      <div className="grid grid-cols-4 gap-4">
          {AppsData?.map((app, index) => (
        <Link to={"/app/:id"}>
            <div
              key={index}
              className="border-2 p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-32 object-cover rounded-md mb-2"
              />
              <h3 className="text-lg font-semibold">{app.title}</h3>
              <p className="text-gray-600 text-sm">{app.companyName}</p>
              <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-2"><img className="w-6" src={download} alt="" />{app.downloads}</div>
                <div className="flex justify-center items-center gap-2"><img className="w-6" src={rating} alt="" />{app.ratingAvg}</div>
              </div>
            </div>
          </Link>
          ))}
      </div>
    </div>
  );
};

export default Apps;
