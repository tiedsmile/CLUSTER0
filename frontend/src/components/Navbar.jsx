// frontend/src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">StudyBuddy <span className="dot">AI</span></div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-actions">
          <Link className="btn btn-ghost" to="/login">Login</Link>
          <Link className="btn btn-primary" to="/signup">Sign up</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
