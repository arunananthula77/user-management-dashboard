import React, { useState } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import './FilterPopup.css';

const FilterPopup = ({ filters, onApply, onClose }) => {
  const [local, setLocal] = useState({ ...filters });

  const handleChange = (field, value) => {
    setLocal((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onApply(local);
    onClose();
  };

  const handleReset = () => {
    const empty = { firstName: '', lastName: '', email: '', department: '' };
    setLocal(empty);
    onApply(empty);
    onClose();
  };

  return (
    <div className="filter-overlay" onClick={onClose}>
      <div className="filter-popup" onClick={(e) => e.stopPropagation()}>
        <div className="filter-header">
          <h3>Filter Users</h3>
          <button className="filter-close" onClick={onClose}>✕</button>
        </div>
        <div className="filter-body">
          <div className="filter-field">
            <label>First Name</label>
            <input
              type="text"
              placeholder="Filter by first name"
              value={local.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
            />
          </div>
          <div className="filter-field">
            <label>Last Name</label>
            <input
              type="text"
              placeholder="Filter by last name"
              value={local.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
            />
          </div>
          <div className="filter-field">
            <label>Email</label>
            <input
              type="text"
              placeholder="Filter by email"
              value={local.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
          </div>
          <div className="filter-field">
            <label>Department</label>
            <select
              value={local.department}
              onChange={(e) => handleChange('department', e.target.value)}
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="filter-footer">
          <button className="btn btn-outline" onClick={handleReset}>Reset</button>
          <button className="btn btn-primary" onClick={handleApply}>Apply Filters</button>
        </div>
      </div>
    </div>
  );
};

export default FilterPopup;
