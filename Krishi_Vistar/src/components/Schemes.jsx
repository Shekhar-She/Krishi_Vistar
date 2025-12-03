import React from "react";

const Schemes = () => {
  const schemesData = [
    {
      title: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
      description:
        "इस योजना के तहत किसानों को हर साल ₹6000 की वित्तीय सहायता तीन समान किश्तों में सीधे उनके बैंक खाते में भेजी जाती है।",
      link: "https://pmkisan.gov.in/",
    },
    {
      title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
      description:
        "फसल बीमा योजना किसानों को प्राकृतिक आपदा, कीट या रोगों से होने वाले नुकसान पर बीमा सुरक्षा प्रदान करती है।",
      link: "https://pmfby.gov.in/",
    },
    {
      title: "Soil Health Card Scheme",
      description:
        "इस योजना के तहत किसानों को उनकी ज़मीन की गुणवत्ता और पोषण स्तर की जानकारी देने के लिए Soil Health Card उपलब्ध कराया जाता है।",
      link: "https://soilhealth.dac.gov.in/",
    },
    {
      title: "Pradhan Mantri Krishi Sinchai Yojana (PMKSY)",
      description:
        "यह योजना किसानों को सिंचाई के लिए पर्याप्त पानी उपलब्ध कराने और 'हर खेत को पानी' देने पर केंद्रित है।",
      link: "https://pmksy.gov.in/",
    },
    {
      title: "National Mission on Sustainable Agriculture (NMSA)",
      description:
        "यह योजना किसानों को जलवायु परिवर्तन और पर्यावरणीय चुनौतियों से निपटने के लिए टिकाऊ कृषि प्रथाओं को बढ़ावा देती है।",
      link: "https://agricoop.nic.in/",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-50 to-green-100 py-10 px-6 font-sans">
      <h1 className="text-4xl font-bold text-green-800 mb-10 text-center">
        Government Schemes for Farmers
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {schemesData.map((scheme, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <h2 className="text-2xl font-semibold text-green-700 mb-3">
              {scheme.title}
            </h2>
            <p className="text-gray-600 mb-4">{scheme.description}</p>
            <a
              href={scheme.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors duration-300"
            >
              Learn More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schemes;
