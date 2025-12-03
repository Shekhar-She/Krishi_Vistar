import React from "react";

const WhyA4Agriculture = () => {
  return (
    <div className="relative bg-white">
      {/* Top SVG Shape Divider */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="w-full h-20"
        >
          <path
            opacity="0.33"
            d="M473,67.3c-203.9,88.3-263.1-34-320.3,0C66,119.1,0,59.7,0,59.7V0h1000v59.7 
            c0,0-62.1,26.1-94.9,29.3c-32.8,3.3-62.8-12.3-75.8-22.1C806,49.6,745.3,8.7,694.9,4.7S492.4,59,473,67.3z"
            className="fill-green-600"
          ></path>
          <path
            opacity="0.66"
            d="M734,67.3c-45.5,0-77.2-23.2-129.1-39.1c-28.6-8.7-150.3-10.1-254,39.1 
            s-91.7-34.4-149.2,0C115.7,118.3,0,39.8,0,39.8V0h1000v36.5c0,0-28.2-18.5-92.1-18.5
            C810.2,18.1,775.7,67.3,734,67.3z"
            className="fill-green-500"
          ></path>
          <path
            d="M766.1,28.9c-200-57.5-266,65.5-395.1,19.5C242,1.8,242,5.4,184.8,20.6
            C128,35.8,132.3,44.9,89.9,52.5C28.6,63.7,0,0,0,0h1000c0,0-9.9,40.9-83.6,48.1
            S829.6,47,766.1,28.9z"
            className="fill-green-400"
          ></path>
        </svg>
      </div>

      {/* Content Section */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Krishi-Vistar?</h2>
        <p className="text-gray-600 mb-4">
          Krishi Vistar farmers aur agriculture students ke liye ek trusted digital platform hai.
Is portal par aapko crops information, weather updates, modern farming techniques, aur expert advice ek hi jagah milta hai.
Hamari aim hai farming ko easy, modern aur productive banana, taki har kisan apni fasal se maximum fayda le sake.
Krishi Vistar ke sath, aap apne kheti ke decisions smart aur informed bana sakte ho.
        </p>
        
        <a
          href="https://www.krishivistar.gov.in/AboutExtension.aspx"
          className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition"
        >
          About us
        </a>
      </div>
    </div>
  );
};

export default WhyA4Agriculture;
