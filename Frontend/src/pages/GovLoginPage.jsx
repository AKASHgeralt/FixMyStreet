import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { govAuthAPI } from '../services/api';

function GovLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      const data = await govAuthAPI.login(email, password);
      setMessage('Login successful! Redirecting...');
      setTimeout(() => navigate('/gov/dashboard'), 800);
    } catch (err) {
      setMessage(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="auth-form-container">
        <div className="auth-header">
          <h2>Government Login</h2>
          <p className="auth-subtitle">Sign in to manage and verify street issue reports</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Government Email <span className="required">*</span></label>
            <input id="email" type="email" className="form-input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="gov.email@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password <span className="required">*</span></label>
            <input id="password" type="password" className="form-input" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter your password" required />
          </div>
          {message && (
            <div className={`form-message ${message.includes('successful') ? 'success-message' : 'demo-message'}`}>{message}</div>
          )}
          <button type="submit" className="submit-button" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
      </div>
    </div>
  );
}

export default GovLoginPage;


