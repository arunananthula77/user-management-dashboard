import React from 'react';
import './UserTable.css';

const SORT_COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
];

const UserTable = ({ users, sortField, sortOrder, onSort, onEdit, onDelete, loading }) => {
  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon neutral">⇅</span>;
    return <span className="sort-icon active">{sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  if (loading) {
    return (
      <div className="table-loading">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className="table-empty">
        <div className="empty-icon">👤</div>
        <p>No users found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="user-table">
        <thead>
          <tr>
            {SORT_COLUMNS.map(({ key, label }) => (
              <th key={key} onClick={() => onSort(key)} className="sortable-th">
                <span>{label}</span>
                <SortIcon field={key} />
              </th>
            ))}
            <th className="actions-th">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="user-row">
              <td><span className="id-badge">#{user.id}</span></td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td><a className="email-link" href={`mailto:${user.email}`}>{user.email}</a></td>
              <td><span className="dept-badge">{user.department}</span></td>
              <td>
                <div className="action-btns">
                  <button className="btn-action btn-edit" onClick={() => onEdit(user)} title="Edit user">
                    ✏️ Edit
                  </button>
                  <button className="btn-action btn-delete" onClick={() => onDelete(user)} title="Delete user">
                    🗑️ Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
