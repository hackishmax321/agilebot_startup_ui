import React from 'react';
import './index.css';
import { FiDownload, FiArrowRight } from 'react-icons/fi';

function Header() {
  return (
    <header className="header" id="home">
      <div className="header-container">
        <div className="header-content">
          <h1 className="header-title">
            <span className="text-gradient">Welcome to</span>
            <span className="shine">AgileBot</span>
          </h1>
          <h2 className="header-subtitle">
            <span className="text-muted">Your solution for </span>
            <span className="text-rotate">
              <span>team collaboration</span>
              <span>task management</span>
              <span>project tracking</span>
            </span>
          </h2>
          <p className="header-description">
            A comprehensive project management platform designed to streamline your workflow,
            enhance team productivity, and deliver projects on time.
          </p>
          <div className="header-actions">
            <a href="#features" className="btn btn-primary">
              Explore Features <FiArrowRight className="icon-right" />
            </a>
            <a href="/docs/ProjectFlow_Overview.pdf" download className="btn btn-outline">
              Download Brochure <FiDownload className="icon-right" />
            </a>
          </div>
        </div>
        <div className="header-image">
          <div className="image-wrapper">
            <div className="glow-effect"></div>
            <img 
              src="https://png.pngtree.com/png-vector/20220706/ourmid/pngtree-project-management-png-image_5687733.png" 
              alt="Project Management Dashboard" 
              className="developer-image"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;