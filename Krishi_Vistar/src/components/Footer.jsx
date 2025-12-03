import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-700 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        
        <div className="mb-4 md:mb-0">
          <h1 className="text-xl font-bold">Krishi Vistar</h1>
          <p className="text-sm">Your trusted agriculture portal</p>
        </div>

        {/* Quick Links */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Crops Info</a>
          <a href="#" className="hover:underline">Contact</a>
          <a href="#" className="hover:underline">About</a>
        </div>

        {/* Social Media */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-yellow-300">Facebook</a>
          <a href="#" className="hover:text-yellow-300">Twitter</a>
          <a href="#" className="hover:text-yellow-300">Instagram</a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-4 text-sm">
        &copy; {new Date().getFullYear()} Krishi Vistar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
