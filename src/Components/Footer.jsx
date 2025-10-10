import React from "react";
import logo from "./../../public/assets/logo.png"; 

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-gray-300 py-10 px-6 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
        {/* Logo + Info */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <div className="flex items-center gap-2 mb-3">
            <img src={logo} alt="HERO.IO logo" className="w-10" />
            <h2 className="text-2xl font-bold text-white">HERO.IO</h2>
          </div>
          <p className="text-sm text-gray-400">
            Providing reliable tech since 1992.<br />
            We build innovative digital products for everyone.
          </p>
        </div>

        {/* Links / Navigation */}
        <div className="flex flex-col items-center sm:items-start">
          <h6 className="text-white font-semibold mb-3 text-lg">Explore</h6>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-purple-400 transition">Home</a></li>
            <li><a href="/app" className="hover:text-purple-400 transition">Apps</a></li>
            <li><a href="/installation" className="hover:text-purple-400 transition">Installation</a></li>
            <li><a href="https://github.com/BugFree-Samia" className="hover:text-purple-400 transition">GitHub</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-center sm:items-start">
          <h6 className="text-white font-semibold mb-3 text-lg">Follow Us</h6>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-400 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 4.557a9.8 9.8 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.861 9.861 0 0 1-3.127 1.195A4.92 4.92 0 0 0 16.616 3a4.924 4.924 0 0 0-4.92 4.92c0 .385.045.762.127 1.125C7.691 8.816 4.066 6.865 1.64 3.906a4.92 4.92 0 0 0-.666 2.475c0 1.71.87 3.218 2.19 4.098a4.903 4.903 0 0 1-2.229-.616v.062a4.93 4.93 0 0 0 3.946 4.827 4.935 4.935 0 0 1-2.224.084 4.936 4.936 0 0 0 4.604 3.417A9.867 9.867 0 0 1 0 19.54 13.924 13.924 0 0 0 7.548 22c9.142 0 14.307-7.721 13.995-14.646A9.935 9.935 0 0 0 24 4.557z" />
              </svg>
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.34 3.608 1.315.975.975 1.253 2.242 1.315 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.34 2.633-1.315 3.608-.975.975-2.242 1.253-3.608 1.315-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.34-3.608-1.315-.975-.975-1.253-2.242-1.315-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.34-2.633 1.315-3.608C4.523 2.573 5.79 2.295 7.156 2.233 8.422 2.175 8.802 2.163 12 2.163zm0 1.837c-3.162 0-3.532.012-4.768.07-1.02.046-1.573.216-1.936.38a3.898 3.898 0 0 0-1.415.924 3.898 3.898 0 0 0-.924 1.415c-.164.363-.334.916-.38 1.936-.058 1.236-.07 1.606-.07 4.768s.012 3.532.07 4.768c.046 1.02.216 1.573.38 1.936.216.494.507.941.924 1.415.474.417.921.708 1.415.924.363.164.916.334 1.936.38 1.236.058 1.606.07 4.768.07s3.532-.012 4.768-.07c1.02-.046 1.573-.216 1.936-.38a3.898 3.898 0 0 0 1.415-.924 3.898 3.898 0 0 0 .924-1.415c.164-.363.334-.916.38-1.936.058-1.236.07-1.606.07-4.768s-.012-3.532-.07-4.768c-.046-1.02-.216-1.573-.38-1.936a3.898 3.898 0 0 0-.924-1.415 3.898 3.898 0 0 0-1.415-.924c-.363-.164-.916-.334-1.936-.38-1.236-.058-1.606-.07-4.768-.07zm0 3.838a5.999 5.999 0 1 1 0 11.998 5.999 5.999 0 0 1 0-11.998zm0 9.868a3.87 3.87 0 1 0 0-7.74 3.87 3.87 0 0 0 0 7.74zm7.2-10.847a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z" />
              </svg>
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.406.593 24 1.325 24h11.497v-9.294H9.692v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.657-4.788 1.325 0 2.464.098 2.797.142v3.24h-1.92c-1.507 0-1.8.717-1.8 1.77v2.32h3.6l-.468 3.622h-3.132V24h6.145C23.406 24 24 23.406 24 22.674V1.326C24 .593 23.406 0 22.675 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} HERO.IO — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
