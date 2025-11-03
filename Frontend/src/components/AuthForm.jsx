import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthForm.css';

function AuthForm() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  
  // 'login' or 'register'
  const [mode, setMode] = useState('login'); 
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState(''); // Only for register
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    try {
      let result;
      if (mode === 'login') {
        result = await login(email, password);
      } else {
        if (!username) {
          setMessage('Please enter a username');
          setIsLoading(false);
          return;
        }
        result = await register(username, email, password);
      }

      if (result.success) {
        setMessage(mode === 'login' ? 'Login successful! Redirecting...' : 'Registration successful! Redirecting...');
        // Redirect to dashboard after successful auth
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        setMessage(result.error || 'An error occurred');
      }
    } catch (error) {
      setMessage(error.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-form-container">
      <div className="auth-header">
        <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="auth-subtitle">
          {mode === 'login' 
            ? 'Sign in to your account to continue' 
            : 'Join FixMyStreet to report and track street issues'}
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="auth-form">
        {/* Only show Username field in 'register' mode */}
        {mode === 'register' && (
          <div className="form-group">
            <label htmlFor="username">
              Username <span className="required">*</span>
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
              className="form-input"
              aria-label="Username"
            />
            <span className="helper-text">Choose a unique username (3-20 characters)</span>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="your.email@example.com"
            className="form-input"
            aria-label="Email address"
          />
          <span className="helper-text">
            {mode === 'login' 
              ? 'Enter the email address associated with your account' 
              : "We'll use this to send you updates about your reports"}
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="password">
            Password <span className="required">*</span>
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder={mode === 'login' ? 'Enter your password' : 'Create a strong password'}
            className="form-input"
            aria-label="Password"
          />
          <span className="helper-text">
            {mode === 'login' 
              ? 'Enter your account password' 
              : 'Use at least 8 characters with a mix of letters and numbers'}
          </span>
        </div>

        {message && (
          <div className={`form-message ${message.includes('DEMO') ? 'demo-message' : 'success-message'}`}>
            {message}
          </div>
        )}

        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>
      </form>

      <div className="toggle-mode">
        {mode === 'login' ? (
          <p>
            Don't have an account?{' '}
            <span className="toggle-link" onClick={toggleMode} role="button" tabIndex={0}>
              Register here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{' '}
            <span className="toggle-link" onClick={toggleMode} role="button" tabIndex={0}>
              Sign in here
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthForm;