// Header.js
import React from 'react';
import './Header.css'; // For styling
import { NavLink } from 'react-router-dom'; // Use NavLink instead of Link

const Header = () => {
  return (
    <header className="header">
      <div className="title">
        Green Books
      </div>
      <nav className="navbar">
        <ul className="nav-links">
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""} end>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/library" className={({ isActive }) => isActive ? "active" : ""}>
              Library
            </NavLink>
          </li>
          <li className="nav-item nav-item1">
            <NavLink to="/studio" className={({ isActive }) => isActive ? "active" : ""}>
              Studio
            </NavLink>
          </li>
          <li className="nav-item nav-item2">
            <NavLink to="/publisher" className={({ isActive }) => isActive ? "active" : ""}>
              Publisher
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
