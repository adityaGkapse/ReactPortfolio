import React, { useState } from "react";
import "../Style/Navbar.css";

import logo from "./stake-seeklogo.png";

const languages = [
  "Bahasa Indonesia",
  "Bahasa Melayu",
  "Dansk",
  "Deutsch",
  "English",
  "Español",
  "Español Latinoamérica",
  "Français",
  "Italiano",
  "Magyar",
  "Nederlands",
  "Norsk",
  "Polski",
  "Português (Brasil)",
  "Português (Portugal)",
  "Română",
  "Suomi",
  "Svenska",
  "Türkçe",
  "Wikang Filipino",
  "Čeština",
  "Ελληνικά",
  "Русский",
  "עברית",
  "العربية",
  "हिन्दी",
  "தமிழ்",
  "తెలుగు",
  "ไทย",
  "日本語",
  "简体中文",
  "繁體中文",
  "한국어",
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [qrVisible, setQrVisible] = useState(false);

  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className="navbar">
        <a href="/" className="brand">
          <img src={logo} alt="logo" className="brand-logo" />
        </a>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <div className="bar" />
          <div className="bar" />
          <div className="bar" />
        </div>

        <ul className={`nav ${isOpen ? "open" : ""}`}>
          {["MOVIES", "TV SHOWS", "LIVE TV"].map((item) => (
            <li key={item}>
              <button onClick={() => handleScroll(item)} className="nav-link">
                {item}
              </button>
            </li>
          ))}

          {/* Subscriptions QR */}
          <li>
            <button
              className="nav-link"
              onClick={() => setQrVisible(true)}
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <i className="bi bi-qr-code-scan" />
              Subscriptions
            </button>
          </li>

            <a 
            className="nav-link"
            href="/signup"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            Login
            </a>

          {/* Language Dropdown */}
          <li className="lang-dropdown-container">
            <div className="lang-btn">
              EN <span className="arrow">▾</span>
            </div>
            <div className="lang-dropdown">
              {languages.map((lang, index) => (
                <div key={index} className="lang-option">
                  {lang}
                </div>
              ))}
            </div>
          </li>
        </ul>
      </nav>

      {/* QR Code Centered Popup */}
      {qrVisible && (
        <div className="qr-popup-overlay" onClick={() => setQrVisible(false)}>
          <div className="qr-popup-card" onClick={(e) => e.stopPropagation()}>
            <img
              src="https://images.seeklogo.com/logo-png/21/2/qr-code-logo-png_seeklogo-217342.png"
              alt="QR Code"
              className="qr-code-image"
            />
            <p>Scan this QR code to subscribe!</p>
            <button className="close-btn" onClick={() => setQrVisible(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
