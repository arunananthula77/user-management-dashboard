import React from 'react';
import './Header.css';

const Header = ({ onAddUser }) => {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo">UM</div>
          <div>
            <h1 className="header-title">User Management</h1>
            <p className="header-subtitle">Dashboard</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={onAddUser}>
          <span className="btn-icon">+</span> Add User
        </button>
      </div>
    </header>
  );
};

export default Header;
