import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <h1>TASKO</h1>
      </div>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/post-task">Post Task</Link>
        <Link to="/payments" target="_blank">Earnings</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login" target="_blank">Login</Link>
      </nav>
    </header>
  );
}

export default Navbar;
