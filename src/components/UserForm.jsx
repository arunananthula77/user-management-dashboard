import React, { useState, useEffect } from 'react';
import { validateForm } from '../utils/validators';
import { DEPARTMENTS } from '../utils/constants';
import './UserForm.css';

const EMPTY_FORM = { firstName: '', lastName: '', email: '', department: '' };

const UserForm = ({ user, onSubmit, onClose, submitting }) => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const isEdit = !!user;

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        department: user.department || '',
      });
    } else {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
  }, [user]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = () => {
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit User' : 'Add New User'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className={`form-field ${errors.firstName ? 'has-error' : ''}`}>
            <label>First Name <span className="required">*</span></label>
            <input
              type="text"
              placeholder="Enter first name"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
            />
            {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
          </div>

          <div className={`form-field ${errors.lastName ? 'has-error' : ''}`}>
            <label>Last Name <span className="required">*</span></label>
            <input
              type="text"
              placeholder="Enter last name"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
            />
            {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
          </div>

          <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
            <label>Email <span className="required">*</span></label>
            <input
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className={`form-field ${errors.department ? 'has-error' : ''}`}>
            <label>Department <span className="required">*</span></label>
            <select
              value={formData.department}
              onChange={(e) => handleChange('department', e.target.value)}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.department && <span className="error-msg">{errors.department}</span>}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose} disabled={submitting}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Saving...' : isEdit ? 'Update User' : 'Add User'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserForm;
