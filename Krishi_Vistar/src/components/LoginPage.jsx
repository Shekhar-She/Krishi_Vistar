import React, { useState } from "react";

function LoginPage({ onLogin, onRegister }) {
  const [isRegister, setIsRegister] = useState(false); // Login/Register toggle
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      // Register
      onRegister({ name, email, password });
    } else {
      // Login
      onLogin({ email, password });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-green-200 font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-96 transform transition-transform duration-500 hover:scale-105">
        <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
          {isRegister ? "Krishi Vistar Register" : "Krishi Vistar Login"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300"
            required
          />

          <button
            type="submit"
            className="bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition-colors duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {/* Toggle Login/Register */}
        <p className="text-center mt-5 text-gray-600">
          {isRegister ? "Already have an account?" : "New user?"}{" "}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-green-700 font-semibold hover:underline"
          >
            {isRegister ? "Login here" : "Register here"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
