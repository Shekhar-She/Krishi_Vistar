import React from "react";

const PortalImage = () => {
  return (
    <div className="flex justify-center mx-auto">
      <div className=" m-1 relative w-full rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="https://wallpaperaccess.com/full/1598227.jpg"
          alt="Krishi Vistar"
          className="w-full h-80 object-cover transform transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 w-full bg-green-700 bg-opacity-60 text-white p-5">
          <h2 className="text-2xl font-bold">Krishi Vistar</h2>
          <p className="text-sm mt-1">Your portal for latest farming tips, crop updates & weather forecasts.</p>
        </div>
      </div>
    </div>
  );
};

export default PortalImage;
