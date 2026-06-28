import React from 'react';
import './ConfirmDelete.css';

const ConfirmDelete = ({ user, onConfirm, onCancel, deleting }) => {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">⚠️</div>
        <h3>Delete User</h3>
        <p>
          Are you sure you want to delete <strong>{user.firstName} {user.lastName}</strong>?
          This action cannot be undone.
        </p>
        <div className="confirm-footer">
          <button className="btn btn-outline" onClick={onCancel} disabled={deleting}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDelete;
