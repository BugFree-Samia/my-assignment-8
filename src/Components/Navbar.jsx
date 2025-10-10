import { Link, useLocation } from "react-router";
import { useState } from "react";
import logo from "./../../public/assets/logo.png";
import github from "./../../public/assets/github.png";

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Apps", path: "/app" },
    { name: "Installation", path: "/installation" },
  ];

  return (
    <nav className="bg-white shadow-sm fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="logo" className="w-8" />
          <span className="font-bold text-lg text-gray-800">HERO.IO</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`font-medium transition-colors ${
                  pathname === item.path
                    ? "text-purple-600 border-b-2 border-purple-500 pb-1"
                    : "text-gray-700 hover:text-purple-600"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* GitHub Button (visible on all devices) */}
        <a
          href="https://github.com/BugFree-Samia"
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg shadow hover:opacity-90"
        >
          <img src={github} alt="GitHub" className="w-5" />
          <span>Contribute</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col space-y-1 ml-3"
        >
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-transform ${
              open ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-transform ${
              open ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-sm z-[60]">
          <ul className="flex flex-col p-4 space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`block py-2 text-sm font-medium ${
                    pathname === item.path
                      ? "text-purple-600"
                      : "text-gray-700 hover:text-purple-600"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}

            {/* Contribute Button for Mobile */}
            <li className="pt-3 border-t">
              <a
                href="https://github.com/BugFree-Samia"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg px-4 py-2 justify-center w-full shadow hover:opacity-90"
              >
                <img src={github} alt="GitHub" className="w-5" />
                <span>Contribute</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
