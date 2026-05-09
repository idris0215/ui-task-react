import React, { useState, useEffect } from "react";
import './menu.css'


export default function MenuEx() {
  let [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = isDark ? "#080707" : "#ffffff";
    document.body.style.backgroundColor = isDark ? "#ffffff" : "#080707";
  }, [isDark]);

  let toggleBackground = () => {
    setIsDark(!isDark);
  };

  return (
     <div className="app-container">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo-section">
            <span className="brand-name">Sunbite</span>
          </div>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#menu">Menu</a>
          </div>

          <div className="nav-actions">
            <button className="theme-toggle"  onClick={toggleBackground}>{isDark ? "Light" : "Dark"}</button>
          </div>
        </div>
      </nav>

     
      </div>
   
  );
}
  

