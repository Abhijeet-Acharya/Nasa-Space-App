// src/AllComponents/Sidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { path: '/', label: 'HOME', icon: '◆' },
    { path: '/dashboard', label: 'DASHBOARD', icon: '◎' },
    { path: '/navigation', label: 'NAVIGATION', icon: '▲' },
    { path: '/health', label: 'HEALTH', icon: '♡' },
    { path: '/physico', label: 'PHYSIO', icon: '◯' },
    { path: '/communication', label: 'COMMS', icon: '⚡' },
    { path: '/equipment', label: 'EQUIPMENT', icon: '⚙' },
    { path: '/spavenova', label: 'ANALYSIS', icon: '★' },
    { path: '/FoodStorage', label: 'STORAGE', icon: '◉' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'expanded' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">◈</span>
          {isOpen && <span className="logo-text">ASTRO-IGNIS</span>}
        </div>
        <button
          className="sidebar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
          aria-expanded={isOpen}
        >
          <span>{isOpen ? '‹' : '›'}</span>
        </button>
      </div>

      <nav className="sidebar-nav" role="navigation" aria-label="Main navigation">
        <ul className="nav-items">
          {navItems.map((item) => (
            <li key={item.path} className="nav-item">
              <NavLink
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {isOpen && <span className="nav-text">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="status">
          <span className="status-dot"></span>
          {isOpen && <span className="status-text">ONLINE</span>}
        </div>
      </div>
    </aside>
  );
}
