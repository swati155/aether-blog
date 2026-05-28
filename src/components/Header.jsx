import React, { useState } from 'react';
import { Feather, Sun, Moon, Menu, X, PlusCircle, Info, Home } from 'lucide-react';

export default function Header({ currentView, setView, theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="header-container glassmorphism">
      <div className="header-content container">
        {/* Logo */}
        <div className="logo-area" onClick={() => handleNavClick('home')}>
          <Feather className="logo-icon" />
          <span className="logo-text">Aether</span>
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <button 
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            <Home size={16} /> Home
          </button>
          <button 
            className={`nav-link ${currentView === 'create-post' ? 'active' : ''}`}
            onClick={() => handleNavClick('create-post')}
          >
            <PlusCircle size={16} /> Write
          </button>
          <button 
            className={`nav-link ${currentView === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            <Info size={16} /> About
          </button>
        </nav>

        {/* Right side actions */}
        <div className="header-actions">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} className="theme-icon" /> : <Moon size={20} className="theme-icon" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-nav-menu glassmorphism animate-fade-in">
          <nav className="mobile-nav-links">
            <button 
              className={`mobile-nav-link ${currentView === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick('home')}
            >
              <Home size={18} /> Home
            </button>
            <button 
              className={`mobile-nav-link ${currentView === 'create-post' ? 'active' : ''}`}
              onClick={() => handleNavClick('create-post')}
            >
              <PlusCircle size={18} /> Write a Post
            </button>
            <button 
              className={`mobile-nav-link ${currentView === 'about' ? 'active' : ''}`}
              onClick={() => handleNavClick('about')}
            >
              <Info size={18} /> About & Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
