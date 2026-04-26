// src/AllComponents/Sidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const navigationItems = [
    { path: '/', label: 'HOME', icon: '◆' },
    { path: '/navigation', label: 'SPACE EXPLORE', icon: '▲' },
    { path: '/health', label: 'HEALTH ISSUE', icon: '♡' },
    { path: '/physico', label: 'PSYCHOLOGICAL', icon: '◯' },
    { path: '/communication', label: 'COMMUNICATION', icon: '⚡' },
    { path: '/equipment', label: 'EQUIPMENT', icon: '⚙' },
    { path: '/spavenova', label: 'SPACE ANALYSIS', icon: '★' },
    { path: '/Astrofategue', label: 'ASTRO EXPLOIS', icon: '◀' },
    { path: '/FoodStorage', label: 'FOOD STORAGE', icon: '◉' },
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      {/* Header */}
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">◈</div>
          {isOpen && <span className="logo-text">ASTRO-IGNIS</span>}
        </div>
        <button 
          className="toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
        >
          {isOpen ? '‹' : '›'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {navigationItems.map((item) => (
            <li key={item.path} className="nav-item">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="nav-icon">{item.icon}</span>
                {isOpen && <span className="nav-label">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Status */}
      <div className="sidebar-footer">
        <div className="status-indicator">
          <span className="status-dot"></span>
          {isOpen && <span className="status-text">SYSTEM ONLINE</span>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
