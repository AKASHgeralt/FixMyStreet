import React from 'react';
import './HomePage.css';
import backgroundImage from '../assets/background.png';

function HomePage() {
  return (
    <div className="homepage" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="homepage-content">
        <h1 className="homepage-title">Welcome to FixMyStreet!</h1>
        <p className="homepage-quote">Take action believing it matters. Because it does.</p>
      </div>
    </div>
  );
}

export default HomePage;