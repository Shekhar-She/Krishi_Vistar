import React from "react";

const donationMethods = [
  {
    id: 1,
    name: "PayPal",
    link: "https://www.paypal.com/donate",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",
    description: "Donate securely using your PayPal account."
  },
  {
    id: 2,
    name: "UPI / Google Pay / PhonePe",
    link: "upi://pay?pa=yourupiid@upi&pn=KrishiVistar&cu=INR",
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",
    description: "Scan QR code or use your UPI app to donate instantly."
  },
  {
    id: 3,
    name: "Credit / Debit Card",
    link: "#", 
    image: "https://www.agrivi.com/wp-content/uploads/2017/04/Apple-Fire-and-Virus.jpg",// Replace with actual payment gateway link
    description: "Use your card to donate securely."
  }
];

const Donation = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 to-green-200 p-8">
      <h2 className="text-3xl font-bold text-green-900 mb-6 text-center">Support KRISHI-VISTAR</h2>
      
      <p className="text-gray-800 mb-8 text-center">
        Your donation helps us provide farmers with accurate crop information, disease management tips, and more. Any contribution, big or small, makes a difference!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {donationMethods.map((method) => (
          <div key={method.id} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between">
            <h3 className="text-xl font-semibold mb-2 text-green-700">{method.name}</h3>
            <p className="text-gray-700 mb-4">{method.description}</p>
            <a
              href={method.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-700 text-white py-2 px-4 rounded-xl text-center hover:bg-green-800 transition-colors"
            >
              Donate Now
            </a>
          </div>
        ))}
      </div>

      <p className="text-gray-600 mt-8 text-center">
        Thank you for supporting KRISHI-VISTAR! 🙏
      </p>
    </div>
  );
};

export default Donation;
