import React from "react";

const cardsData = [
  {
    id: 1,
    title: "The Nightmare of Every Farmer",
    image: "https://www.agrivi.com/wp-content/uploads/2021/05/Crop-Diseases-The-Nightmare-of-Every-Farmer-1200x565.jpeg",
    description: "White powdery spots on leaves and stems of plants.",
  },
  {
    id: 2,
    title: "Marginal-Leaves-Necrosis",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Marginal-Leaves-Necrosis.jpg",
    description: "Yellow or pale green spots on the upper leaf surface.",
  },
  {
    id: 3,
    title: "Cabbage-Infected",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Cabbage-Infected.jpg",
    description: "Small brown or black spots on leaves causing tissue death.",
  },
  {
    id: 4,
    title: "Fungus-Puccina",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Fungus-Puccina.jpg",
    description: "Orange, red, or brown pustules on leaves and stems.",
  },
  {
    id: 5,
    title: "Apple-Fire-and-Virus",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",
    description: "Rapid death of plant tissues, usually leaves and stems.",
  },
  {
    id: 6,
    title: "Root Rot",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",
    description: "Roots decay due to fungal or bacterial infection.",
  },
  {
    id: 7,
    title: "Wilt Disease",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",
    description: "Drooping and wilting of leaves due to blocked water flow.",
  },
  {
    id: 8,
    title: "Anthracnose",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",
    description: "Dark, sunken lesions on leaves, stems, or fruits.",
  },
  {
    id: 9,
    title: "Bacterial Blight",
    image: "https://www.shutterstock.com/shutterstock/photos/82512328/display_1500/stock-photo-pear-rust-gymnosporabgium-82512328.jpg",
    description: "Water-soaked lesions on leaves that turn brown.",
  },
  {
    id: 10,
    title: "Leaf Curl",
    image: "https://media.istockphoto.com/id/2200019115/photo/close-up-of-diseased-plant-leaves-with-gall-mites-and-leaf-damage-agricultural-crop.jpg?s=612x612&w=0&k=20&c=s9cHR0wgEfVN-8mccWAV3qVVjiyc30ANDkPFB37Yclk=",
    description: "Leaves become thickened, curled, and distorted.",
  },
  {
    id: 11,
    title: "Fruit Rot",
    image: "https://media.istockphoto.com/id/2200019115/photo/close-up-of-diseased-plant-leaves-with-gall-mites-and-leaf-damage-agricultural-crop.jpg?s=612x612&w=0&k=20&c=s9cHR0wgEfVN-8mccWAV3qVVjiyc30ANDkPFB37Yclk=",
    description: "Fruits decay due to fungal infection or bacteria.",
  },
  {
    id: 12,
    title: "Stem Gall",
    image: "https://media.istockphoto.com/id/831226568/photo/leaf-with-holes-eaten-by-pests.jpg?s=612x612&w=0&k=20&c=VirjksMS85edBDwy_MHV2jNG6pAkMBqitrRsxFoDXqU=",
    description: "Swollen galls appear on stems caused by pathogens.",
  },
  {
    id: 13,
    title: "Scab",
    image: "https://media.istockphoto.com/id/831226568/photo/leaf-with-holes-eaten-by-pests.jpg?s=612x612&w=0&k=20&c=VirjksMS85edBDwy_MHV2jNG6pAkMBqitrRsxFoDXqU=",
    description: "Rough, corky lesions on fruits or tubers.",
  },
  {
    id: 14,
    title: "Black Spot",
    image: "https://media.istockphoto.com/id/2232296716/photo/a-leaf-with-ants-crawling-on-it.jpg?s=612x612&w=0&k=20&c=vqg2Jfqa5hMGvGE7M2QqQlHex17gO_he_Pu3YszGBok=",
    description: "Dark black spots on leaves, stems, or fruits.",
  },
  {
    id: 15,
    title: "Leaf Blotch",
    image: "https://media.istockphoto.com/id/2220745044/photo/the-cauliflower-is-affected-by-the-fungus.jpg?s=612x612&w=0&k=20&c=hCyK7MdwiyaD4ndQAtwgxcUQtfjtaGEfjqIFvPRA5yA=",
    description: "Irregularly shaped blotches on leaves causing tissue death.",
  },
  {
    id: 16,
    title: "spoiled tomatoes",
    image: "https://media.istockphoto.com/id/2126217080/photo/sick-spoiled-tomatoes-with-spots-grow-on-the-bush-vegetables-affected-by-late-blight.jpg?s=1024x1024&w=is&k=20&c=K7x-K2-yF74tq7MbVp1hvYZGkHlFxsePwTQZjQkNZcU=",
    
  },
];

const DeciesImages = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 to-green-200 p-8">
      <h2 className="text-3xl font-bold text-green-900 mb-8 text-center">Disease Images</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {cardsData.map((card) => (
          <div key={card.id} className="bg-white rounded-2xl shadow-lg p-4 flex flex-col">
            <img src={card.image} alt={card.title} className="rounded-xl mb-3" />
            <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
            <p className="text-gray-600">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeciesImages;
