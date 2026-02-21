import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo">
          <h1 className="site-title">Grant Opportunities</h1>
          <p className="site-subtitle">Academic &amp; Research Funding Database</p>
        </div>
        <nav className="main-nav">
          <a href="#public">Federal Grants</a>
          <a href="#private">Foundation Grants</a>
          <a href="#about">About</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
