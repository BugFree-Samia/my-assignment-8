/* eslint-disable no-undef */
import { Link, useLocation } from "react-router";
import logo from "./../../public/assets/logo.png";
import github from "./../../public/assets/github.png";

const Navbar = () => {

  const { pathname } = useLocation();
  console.log(pathname);


  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li><a href="/" className={`${pathname === "/" ? "text-red-500" : ""}`}>Home</a></li>
              <li><a href="/app" className={`${pathname === "/app" ? "text-red-500" : ""}`}>Apps</a></li>
              <li><a href="/installation" className={`${pathname === "/installation" ? "text-red-500" : ""}`}>Installation</a></li>
            </ul>
          </div>
          <Link to="/" className="flex">
            <img className="w-8" src={logo} alt="logo" />
            <a className="text-xl">HERO.IO</a>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><a href="/" className={`${pathname === "/" ? "text-[#965af0]" : ""}`}>Home</a>
              <span className={` ${pathname === "/" ? " block border-t-2 border-[#965af0]" : "hidden"}`}></span>
            </li>
            <li><a href="/app" className={`${pathname === "/app" ? "text-[#965af0]" : ""}`}>Apps</a>
              <span className={` ${pathname === "/app" ? " block border-t-2 border-[#965af0]" : "hidden"}`}></span>
            </li>
            <li><a href="/installation" className={`${pathname === "/installation" ? "text-[#965af0]" : ""}`}>Installation</a>
              <span className={` ${pathname === "/installation" ? " block border-t-2 border-[#965af0]" : "hidden"}`}></span>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a href="https://github.com/BugFree-Samia" className="btn">
            <img className="w-5" src={github} alt="" />
            <p>Contribute</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;