import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPopup from './components/FilterPopup';
import UserTable from './components/UserTable';
import Pagination from './components/Pagination';
import UserForm from './components/UserForm';
import ConfirmDelete from './components/ConfirmDelete';
import { useUsers } from './hooks/useUsers';
import { createUser, updateUser, deleteUser } from './api/userService';
import { generateId } from './utils/helpers';
import './styles/global.css';
import './App.css';

const EMPTY_FILTERS = { firstName: '', lastName: '', email: '', department: '' };

export default function App() {
  const { users, setUsers, loading, error, setError } = useUsers();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [showFilter, setShowFilter] = useState(false);

  // Sort
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Async states
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Active filter count badge
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  // Derived data: search + filter + sort + paginate
  const processedUsers = useMemo(() => {
    let result = [...users];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(q) ||
          u.lastName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    // Filters
    if (filters.firstName) result = result.filter((u) => u.firstName.toLowerCase().includes(filters.firstName.toLowerCase()));
    if (filters.lastName) result = result.filter((u) => u.lastName.toLowerCase().includes(filters.lastName.toLowerCase()));
    if (filters.email) result = result.filter((u) => u.email.toLowerCase().includes(filters.email.toLowerCase()));
    if (filters.department) result = result.filter((u) => u.department === filters.department);

    // Sort
    result = result.sort((a, b) => {
      const va = String(a[sortField] ?? '').toLowerCase();
      const vb = String(b[sortField] ?? '').toLowerCase();
      if (sortField === 'id') {
        return sortOrder === 'asc' ? a.id - b.id : b.id - a.id;
      }
      return sortOrder === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    });

    return result;
  }, [users, searchQuery, filters, sortField, sortOrder]);

  const totalCount = processedUsers.length;
  const startIndex = (currentPage - 1) * pageSize;
  const visibleUsers = processedUsers.slice(startIndex, startIndex + pageSize);

  // Reset to page 1 on filter/search/sort change
  useEffect(() => { setCurrentPage(1); }, [searchQuery, filters, sortField, sortOrder, pageSize]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleAddUser = () => { setEditUser(null); setShowForm(true); };
  const handleEditUser = (user) => { setEditUser(user); setShowForm(true); };
  const handleDeleteUser = (user) => setDeleteTarget(user);
  const handleCloseForm = () => { setShowForm(false); setEditUser(null); };

  const handleFormSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editUser) {
        await updateUser(editUser.id, formData);
        setUsers((prev) => prev.map((u) => (u.id === editUser.id ? { ...u, ...formData } : u)));
        showToast('User updated successfully!');
      } else {
        const newUser = { ...formData, id: generateId(users) };
        await createUser(newUser);
        setUsers((prev) => [newUser, ...prev]);
        showToast('User added successfully!');
      }
      handleCloseForm();
    } catch {
      setError('Failed to save user. Please try again.');
      showToast('Failed to save user. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteUser(deleteTarget.id);
      setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
      showToast(`${deleteTarget.firstName} ${deleteTarget.lastName} deleted.`);
      setDeleteTarget(null);
    } catch {
      showToast('Failed to delete user. Please try again.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="app">
      <Header onAddUser={handleAddUser} />

      <main className="main-content">
        <div className="content-wrapper">

          {error && (
            <div className="alert alert-error">
              <span>⚠️ {error}</span>
              <button onClick={() => setError(null)}>✕</button>
            </div>
          )}

          <div className="toolbar">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <button
              className={`btn btn-outline filter-btn ${activeFilterCount > 0 ? 'filter-active' : ''}`}
              onClick={() => setShowFilter(true)}
            >
              🔧 Filters
              {activeFilterCount > 0 && (
                <span className="filter-badge">{activeFilterCount}</span>
              )}
            </button>
          </div>

          <div className="table-meta">
            <span className="result-count">
              {loading ? 'Loading...' : `${totalCount} user${totalCount !== 1 ? 's' : ''} found`}
            </span>
            {(searchQuery || activeFilterCount > 0) && !loading && (
              <button
                className="clear-all-btn"
                onClick={() => { setSearchQuery(''); setFilters(EMPTY_FILTERS); }}
              >
                Clear all filters
              </button>
            )}
          </div>

          <UserTable
            users={visibleUsers}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
            loading={loading}
          />

          {!loading && totalCount > 0 && (
            <Pagination
              currentPage={currentPage}
              pageSize={pageSize}
              totalCount={totalCount}
              onPageChange={setCurrentPage}
              onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
            />
          )}
        </div>
      </main>

      {showFilter && (
        <FilterPopup
          filters={filters}
          onApply={setFilters}
          onClose={() => setShowFilter(false)}
        />
      )}

      {showForm && (
        <UserForm
          user={editUser}
          onSubmit={handleFormSubmit}
          onClose={handleCloseForm}
          submitting={submitting}
        />
      )}

      {deleteTarget && (
        <ConfirmDelete
          user={deleteTarget}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
          deleting={deleting}
        />
      )}

      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}
    </div>
  );
}
