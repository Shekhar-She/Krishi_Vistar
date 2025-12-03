import React from "react";

const ContactForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-green-200 px-4">
      <form className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">Contact Krishi Vistar</h2>
        
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 w-full mb-4"
        />
        
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 w-full mb-4"
        />
        
        <input
          type="text"
          placeholder="Subject"
          className="p-3 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 w-full mb-4"
        />
        
        <textarea
          placeholder="Your Message"
          rows="4"
          className="p-3 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 w-full mb-4 resize-none"
        ></textarea>
        
        <button
          type="submit"
          className="bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition-all w-full"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
