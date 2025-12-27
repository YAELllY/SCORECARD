import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PagPrincipal.css";
import colibri from "../assets/colibri.png"; // ← Importa desde carpeta superior

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSection = (index) => {
    const scrollAmount = window.innerHeight * index;
    window.scrollTo({
      top: scrollAmount,
      behavior: "smooth",
    });
  };

  const handleLetsGoClick = () => {
    navigate("/dashboard"); // Navigate to the dashboard that lists all options
  };

  return (
    <div className="hero-container">
      {/* NAV */}
      <nav>
        <div className="logo">PDI</div>

        <div className="nav-links" style={{ display: menuOpen ? "flex" : "" }}>
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#works">WORKS</a>
          <a href="#services">SERVICES</a>
          <a href="#contacts">CONTACTS</a>
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </nav>

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-content">
          <p className="hero-label">HERE AND NOW</p>

          <h1 className="hero-title">
            <span className="hero-title-gradient">FUTURE</span>
          </h1>

          <p className="hero-description">
            Innovate your mind about the future, where intelligent ideas form
            business innovation from here, and take a step at success.
          </p>

          <button className="cta-button" onClick={handleLetsGoClick}>LET'S GO</button>
        </div>

        {/* IMAGEN DEL COLIBRÍ - GRANDE, SIN CORTE, A LA DERECHA */}
        <div className="hero-image-area">
          <img
            src={colibri}
            alt="Colibrí - Inteligencia Artificial"
            className="hero-image"
          />
        </div>

        {/* FEATURES */}
        <div className="features-section" style={{ gridColumn: "1 / -1" }}>
          <div className="features-grid">
            <div className="feature-item">
              <p className="feature-label">TECHNOLOGY</p>
              <p className="feature-description">
                Cutting-edge solutions that redefine tomorrow's possibilities
                today.
              </p>
            </div>

            <div className="feature-item">
              <p className="feature-label">INNOVATION</p>
              <p className="feature-description">
                Transform visions into reality with next-generation technology.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SIDE NAV */}
      <div className="side-nav">
        <div className="nav-dot" onClick={() => scrollToSection(0)}></div>
        <div className="nav-dot" onClick={() => scrollToSection(1)}></div>
        <div className="nav-dot" onClick={() => scrollToSection(2)}></div>
        <div className="nav-dot" onClick={() => scrollToSection(3)}></div>
      </div>
    </div>
  );
}