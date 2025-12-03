import React from "react";

const Cards = () => {
  return (
    <div className="flex justify-between space-x-4 p-4">
      {/* Card 1 */}
      <div className="bg-blue-600 text-white p-6 rounded-lg flex-1 text-center">
        <h2 className="text-xl font-bold">Wheather Updates</h2>
        <img
    src="https://cdn-icons-png.flaticon.com/512/1116/1116453.png"
    alt="Weather"
    className="w-16 h-16 mx-auto mb-4"
  />

        <p>Information about Wheather.</p>
      </div>

      {/* Card 2 */}
      <div className="bg-green-600 text-white p-6 rounded-lg flex-1 text-center">
        <h2 className="text-xl font-bold">Crop Updates</h2>
        <img
    src="https://cdn-icons-png.flaticon.com/512/2909/2909763.png"
    alt="Crops"
    className="w-16 h-16 mx-auto mb-4"
  />
        <p>Infromation about Crops.</p>
      </div>
    </div>
    
    
  );
};

export default Cards;
