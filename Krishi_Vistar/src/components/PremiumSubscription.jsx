import React, { useState } from "react";

const PremiumSubscription = () => {
  const [subscribedPlan, setSubscribedPlan] = useState(null);

  // Demo payment handler
  const handlePayment = (plan, amount) => {
    // Real integration: Razorpay / PayPal API call here
    alert(`Payment of ₹${amount} for ${plan} plan successful!`);
    setSubscribedPlan(plan);
  };

  const plans = [
    {
      name: "Basic",
      price: 99,
      benefits: [
        "Basic crop protection tips",
        "Weekly disease alerts",
        "Limited video tutorials"
      ]
    },
    {
      name: "Standard",
      price: 199,
      benefits: [
        "Advanced crop protection strategies",
        "Market price alerts",
        "Step-by-step disease prevention guides",
        "Access to video tutorials"
      ]
    },
    {
      name: "Premium",
      price: 299,
      benefits: [
        "All Standard benefits",
        "Exclusive webinars with experts",
        "Organic fertilizer & pesticide guides",
        "Seasonal planting & harvesting calendar",
        "1-on-1 consultation support"
      ]
    }
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-center">Premium Subscription Plans</h1>

      {!subscribedPlan ? (
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.name} className="border rounded p-6 shadow hover:shadow-lg transition">
              <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
              <p className="text-green-700 text-xl font-semibold mb-4">₹{plan.price}</p>
              <ul className="list-disc ml-6 mb-4">
                {plan.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
              <button
                onClick={() => handlePayment(plan.name, plan.price)}
                className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 w-full"
              >
                Pay ₹{plan.price} & Subscribe
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center p-6 border rounded shadow bg-gray-50">
          <h2 className="text-3xl font-bold mb-4 text-green-700">
            🎉 You are subscribed to {subscribedPlan} Plan!
          </h2>
          <p className="mb-4">Thank you for subscribing! You now have access to all premium content of this plan.</p>
          <ul className="list-disc ml-6 text-left max-w-xl mx-auto">
            {plans
              .find((plan) => plan.name === subscribedPlan)
              .benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PremiumSubscription;
