import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Precaution from "./components/Precaution";
import ContactForm from "./components/ContactForm";
import DeciesImages from "./components/DeciesImages";
import PortalImage from "./components/PortalImage";
import Footer from "./components/Footer";
import Lines from "./components/Lines";
import Cards from "./components/Cards";
import WhyA4Agriculture from "./components/WhyA4Agriculture";
import LoginPage from "./components/LoginPage";
import PremiumSubscription from "./components/PremiumSubscription";
import Donation from "./components/Donation";
import Schemes from "./components/Schemes";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  // ✅ Protected Layout (Navbar + Footer automatically add होंगे)
  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? (
      <>
        <Lines />
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        {children}
        <Footer />
      </>
    ) : (
      <Navigate to="/" />
    );
  };

  return (
    <Router>
      <Routes>
        {/* 🔹 Login Page */}
        <Route
          path="/"
          element={
            !isLoggedIn ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/home" />
          }
        />

        {/* 🔹 Home Page */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <PortalImage />
              <Cards />
              <WhyA4Agriculture />
            </ProtectedRoute>
          }
        />

        {/* 🔹 Disease Precautions Page */}
        <Route
          path="/precaution"
          element={
            <ProtectedRoute>
              <Precaution />
            </ProtectedRoute>
          }
        />

        {/* 🔹 Disease Images Page */}
        <Route
          path="/disease-images"
          element={
            <ProtectedRoute>
              <DeciesImages />
            </ProtectedRoute>
          }
        />

        {/* 🔹 Premium Subscription Page */}
        <Route
          path="/premium"
          element={
            <ProtectedRoute>
              <PremiumSubscription />
            </ProtectedRoute>
          }
        />

        {/* 🔹 Donation Page */}
        <Route
          path="/donation"
          element={
            <ProtectedRoute>
              <Donation />
            </ProtectedRoute>
          }
        />

        {/* 🔹 Contact Page */}
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <ContactForm />
            </ProtectedRoute>
          }
        />

        {/* 🔹 Schemes Page (NEW) */}
        <Route
          path="/schemes"
          element={
            <ProtectedRoute>
              <Schemes />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
