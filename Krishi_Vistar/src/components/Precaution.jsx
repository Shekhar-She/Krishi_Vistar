import React, { useState } from "react";

const precautionsData = [
  {
    id: 1,
    title: "Powdery Mildew",
    image: "https://www.agrivi.chtthttps://th.bing.com/th/id/R.8577819f19e9ead2d8557cd5fe931e01?rik=TolRqnpUpTjpsQ&riu=http%3a%2f%2fwww.kastlekare.com%2fwp-content%2fuploads%2fPowdery_mildew.jpg&ehk=0ZvdU52mYbXkziuwRvdrnNYBabY4eypBtxF4X%2bH7nXk%3d&risl=&pid=ImgRaw&r=0https://sl.bing.net/gSo5tI6MPO8ps://th.bing.com/th/id/OIP.nhMTYMWo69e-LXQg6ILCQgHaFi?w=233&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3om/wp-content/uploads/2021/05/Crop-Diseases-The-Nightmare-of-Every-Farmer-1200x565.jpeg",
    description: "Fasal me powdery mildew se bachne ke liye plants ko zyada ghanapan me na lagaye aur unke beech proper distance rakhe. Disease-resistant varieties ka istemal kare aur agar patte ya stem par white powdery spots dikhai de to fungicide spray kare. Purane aur affected leaves ko hata de aur paani sirf soil me de, patton ko geela na kare.Use resistant varieties, avoid overcrowding, and apply fungicides if necessary."
  },
  {
    id: 2,
    title: "Downy Mildew",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Downy-Mildew.jpg",
    description: "Downy mildew se bachne ke liye plants ke beech achhi hawa ka circulation rakhe. Affected patte aur parts ko turant remove kare aur copper-based spray lagaye. Soil ko waterlogged na rakhe aur zyada crowded planting se bache. Regular monitoring se early infection ko roka ja sakta hai.Ensure good air circulation, remove affected leaves, and use copper-based sprays."
  },
  {
    id: 3,
    title: "Leaf Spot",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Leaf-Spot.jpg",
    description: "Leaf spot se bachne ke liye patton ko dry rakhe aur infected patte ya debris ko remove kare. Fungicide spray kare jab spots zyada ho. Plant ke niche sunlight aur hawa ka achha flow rakhe aur crop rotation kare tak soil me pathogens kam ho. Regular sanitation aur proper watering se disease control hota hai.Keep leaves dry, remove infected debris, and apply appropriate fungicides."
  },
  {
    id: 4,
    title: "Rust Disease",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Rust-Disease.jpg",
    description: "PlantRust disease se bachne ke liye resistant varieties lagaye. Infected patte aur parts ko remove kare aur crops ka rotation kare taaki soil me disease fail na ho. Fungicide spray kare agar rust ke spots dikhai de aur overhead watering avoid kare. Proper spacing se airflow maintain hota hai aur infection kam hota hai. resistant varieties, remove infected leaves, and rotate crops."
  },
  {
    id: 5,
    title: "Blight",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Blight.jpg",
    description: "Avoid Blight se bachne ke liye fasal ko wet conditions me na rakhe aur affected parts turant hata de. Preventive fungicide lagaye aur achhi drainage aur airflow maintain kare. Plants ke beech proper distance rakhe aur regular monitoring se early signs detect kare.wetting foliage, remove affected parts, and apply preventive fungicides."
  },
  {
    id: 6,
    title: "Root Rot",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Root-Rot.jpg",
    description: "Root rot se bachne ke liye soil me proper drainage rakhe aur overwatering avoid kare. Roots ko healthy rakhe aur infected roots ko remove kare. Soil me biofungicide ya neem cake ka istemal kare aur repeated planting se soil fatigue avoid kare. Healthy soil aur proper watering se root rot ka risk kam hota hai. proper drainage, avoid overwatering, and treat soil with biofungicides."
  },
  {
    id: 7,
    title: "Wilt Disease",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Wilt-Disease.jpg",
    description: "Use Wilt disease se bachne ke liye disease-free seeds use kare aur crop rotation practice kare. Soil healthy rakhe aur compost ya organic matter ka istemal kare. Overwatering aur drought dono se bache aur infected plants ko turant remove kare. Early detection aur proper soil management se disease control hota hai.-free seeds, practice crop rotation, and maintain soil health."
  },
  {
    id: 8,
    title: "Anthracnose",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Anthracnose.jpg",
    description: "Prune Anthracnose se bachne ke liye infected parts ko prune kare aur burn kare. Overhead watering avoid kare aur copper fungicide preventive measure ke liye lagaye. Plant spacing sahi rakhe aur affected areas me sanitation maintain kare. Proper pruning aur chemical treatment se disease control hota hai. parts, avoid overhead watering, and apply copper fungicide."
  }
];

const Precaution = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 to-green-200 p-8">
      <h2 className="text-3xl font-bold text-green-900 mb-8 text-center">Disease Precautions</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {precautionsData.map((precaution) => (
          <div key={precaution.id} className="bg-white rounded-2xl shadow-lg p-5 flex flex-col justify-between">
            
            {/* Image */}
            <img src={precaution.image} alt={precaution.title} className="rounded-xl mb-3 h-40 object-cover" />

            {/* Title */}
            <h3 className="text-xl font-semibold mb-2">{precaution.title}</h3>
            
            {/* Description */}
            <p className="text-gray-700">
              {expandedId === precaution.id ? precaution.description : precaution.description.substring(0, 50) + '...'}
            </p>

            {/* Read More / Read Less Button */}
            <button
              onClick={() => toggleExpand(precaution.id)}
              className="mt-3 text-green-700 font-semibold hover:underline text-left"
            >
              {expandedId === precaution.id ? "Read Less" : "Read More"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Precaution;
