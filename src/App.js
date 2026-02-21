import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GrantList from './components/GrantList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <GrantList />
      <footer className="site-footer">
        <div className="footer-inner">
          <p>Grant Opportunities — Federal &amp; Foundation Funding Database</p>
          <p className="footer-note">Federal data from Grants.gov. For informational purposes only.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
