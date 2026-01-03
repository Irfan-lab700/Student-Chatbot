import React from 'react';

export const Header = () => {
  return (
    <nav className="navbar navbar-dark px-3" style={{ backgroundColor: "#370335ff" }}>
      <div className="d-flex align-items-center">
        <img
          src="/image.png"
          alt="Logo"
          style={{ width: "40px", height: "40px", marginRight: "10px" }}
        />
        <span className="navbar-brand">Student Chatbot</span>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <a href="/" style={{ textDecoration: "none", color: "beige" }}>
          Home
        </a>
        <a href="/about" style={{ textDecoration: "none", color: "beige" }}>
          About
        </a>
      </div>
    </nav>
  );
};



