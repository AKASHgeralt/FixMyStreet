import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="header-nav">
      <Link to="/" className="nav-logo">
        <span className="logo-text">FixMyStreet</span>
        <img 
          src="https://fonts.gstatic.com/s/i/short-term/release/googlesymbols/home_repair_service/default/48px.svg" 
          alt="Logo" 
          className="logo-icon"
          onError={(e) => {
            // Fallback to a street/road icon if the image fails to load
            e.target.src = 'https://www.svgrepo.com/show/316624/road.svg';
          }}
        />
      </Link>
      <ul className="nav-links">
        {isAuthenticated ? (
          <>
            <li>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/submit" className="nav-link-button">
                Submit a Report
              </Link>
            </li>
            <li>
              <span className="nav-link" style={{ marginRight: '1rem' }}>
                {user?.username || user?.email}
              </span>
            </li>
            <li>
              <button 
                onClick={handleLogout}
                className="nav-link"
                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/submit" className="nav-link-button">
                Submit a Report
              </Link>
            </li>
            <li>
              <Link to="/login" className="nav-link">
                Login
              </Link>
            </li>
            <li>
              <Link to="/gov/login" className="nav-link">
                Gov Login
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Header;