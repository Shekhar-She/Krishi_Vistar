import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ isLoggedIn, onLogout }) => {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center shadow-md">
      {/* Logo / Brand */}
      <div className="text-2xl font-bold tracking-wide">
        KRISHI-VISTAR
      </div>

      {/* Navigation Links */}
      <ul className="flex space-x-6">
        <li>
          <Link to="/home" className="hover:text-gray-300">
            Home
          </Link>
        </li>

        {isLoggedIn && (
          <>
            <li>
              <Link to="/schemes" className="hover:text-gray-300">
                Schemes
              </Link>
            </li>
            <li>
              <Link to="/disease-images" className="hover:text-gray-300">
                Disease-Images
              </Link>
            </li>
            <li>
              <Link to="/precaution" className="hover:text-gray-300">
                Disease-Precautions
              </Link>
            </li>
            <li>
              <Link to="/premium" className="hover:text-gray-300">
                Premium-Subscription
              </Link>
            </li>
            <li>
              <Link to="/donation" className="hover:text-gray-300">
                Donation
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-300">
                Contact
              </Link>
            </li>
          </>
        )}
      </ul>

      {/* Button */}
      <div className="flex gap-4">
        {isLoggedIn && (
          <button
            onClick={onLogout}
            className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 cursor-pointer"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
