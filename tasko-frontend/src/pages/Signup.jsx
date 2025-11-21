import React, { useState } from 'react';
import API from '../api';
import './Signup.css';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/signup', { email, password });
      alert('Signup successful');
      window.location.href = '/login';
    } catch {
      alert('Signup failed');
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Create Your Tasko Account</h2>
        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Sign Up</button>
        </form>
        <p className="signup-hint">Already have an account? <a href="/login">Login</a></p>
      </div>
    </div>
  );
}

export default Signup;