import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/Logo';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiMail, FiFileText, FiUser, FiLogOut } from 'react-icons/fi';
import './index.css';

function NavBar({ onSignInClick, isLoggedIn, username, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleSignInClick = () => {
    setIsOpen(false);
    onSignInClick();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    onLogout();
    setIsOpen(false);
    window.location.href = '/';
  };

  return (
    <nav className={`navbar ${isOpen ? 'open' : ''}`}>
      <div className="navbar-container">
        <div className="logo">
          <Link to="/">
            <Logo />
          </Link>
        </div>
        
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </div>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <div className="nav-links">
            <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/services" className="nav-link" onClick={() => setIsOpen(false)}>Services</Link>
            {isLoggedIn && (
              <Link to="/dashboard" className="nav-link" onClick={() => setIsOpen(false)}>Dashboard</Link>
            )}
            <Link to="/works" className="nav-link" onClick={() => setIsOpen(false)}>Works</Link>
            
            {isLoggedIn ? (
              <div className="user-section">
                <span className="username">{username}</span>
                <button 
                  className="nav-link logout-btn" 
                  onClick={handleLogout}
                >
                  <FiLogOut size={16} style={{ marginRight: '5px' }} />
                  Logout
                </button>
              </div>
            ) : (
              <button 
                className="nav-link sign-in-btn" 
                onClick={handleSignInClick}
              >
                <FiUser size={16} style={{ marginRight: '5px' }} />
                Sign In
              </button>
            )}
          </div>
          
          <div className="nav-social">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FiGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FiLinkedin size={20} />
            </a>
            <a href="mailto:you@example.com" className="social-icon">
              <FiMail size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;