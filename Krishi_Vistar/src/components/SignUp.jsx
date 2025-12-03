import React, { useState } from "react";

function SignUp() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "test@example.com") {
      setMessage("User already exists!");
    } else {
      setMessage("User registered successfully!");
    }
    setEmail(""); // form clear
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sign Up - Krishi Vistar</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default SignUp;
