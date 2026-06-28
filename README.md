# User Management Dashboard

A responsive React application to manage users with full CRUD operations using the JSONPlaceholder mock API.

## Live Demo

> Add your deployed URL here after deployment (Vercel link)

## Project Overview

This application provides administrators with a clean interface to:
- View all users in a sortable, searchable table
- Add new users via a validated form modal
- Edit existing user details with pre-populated fields
- Delete users with a confirmation safety prompt
- Filter users by multiple fields via a filter popup
- Navigate large datasets using flexible pagination controls

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | Frontend framework & build tool |
| Axios | HTTP requests to JSONPlaceholder API |
| CSS3 (custom) | Styling — no UI library dependency |
| JSONPlaceholder | Mock REST API backend |

## Features

- CRUD operations (Create, Read, Update, Delete)
- Real-time search across first name, last name, email
- Filter popup (first name, last name, email, department)
- Multi-field sorting (all columns, asc/desc toggle)
- Pagination with 10 / 25 / 50 / 100 rows-per-page options
- Client-side form validation with inline error messages
- Error handling with user-friendly alerts
- Toast notifications for all CRUD actions
- Fully responsive (mobile, tablet, desktop)
- Loading spinner while data fetches

## Installation & Setup

**Prerequisites:** Node.js v18+, npm

```bash
git clone https://github.com/YOUR_USERNAME/user-management-dashboard.git
cd user-management-dashboard
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

```bash
# Production build
npm run build
```

## Folder Structure

```
src/
  api/userService.js         - Axios API layer
  components/
    Header.jsx               - App branding + Add User button
    SearchBar.jsx            - Real-time search input
    FilterPopup.jsx          - Multi-field filter modal
    UserTable.jsx            - Data table with sorting
    Pagination.jsx           - Page controls + page-size selector
    UserForm.jsx             - Add/Edit user modal form
    ConfirmDelete.jsx        - Delete safety confirmation modal
  hooks/useUsers.js          - Custom hook for initial data fetch
  utils/
    validators.js            - Form validation logic
    constants.js             - API URL, page sizes, departments
    helpers.js               - Data mapping, ID generation
  styles/global.css          - CSS variables, shared styles
  App.jsx                    - Root component
```

## Engineering Assumptions

1. **Name splitting:** JSONPlaceholder returns a full `name` string. Split on first space: before = firstName, after = lastName.
2. **Department:** No department in the API. Assigned deterministically as `DEPARTMENTS[user.id % 7]` from a predefined list: IT, Engineering, Sales, HR, Finance, Marketing, Operations.
3. **Mock API writes:** JSONPlaceholder simulates but does not persist writes. All changes are reflected in local React state.
4. **ID generation:** New users get `max(existing ids) + 1` to avoid collisions.
5. **Pagination reset:** Changing search, filters, sort, or page size resets to page 1.

## Challenges Faced

- **No real persistence:** JSONPlaceholder is read-only. Solved by treating local React state as the source of truth for all mutations.
- **Responsive table:** Wide tables break on narrow screens. Fixed with `overflow-x: auto` on the table container.
- **Pagination ellipsis:** Computing correct page windows for large page counts required careful boundary conditions.

## Future Improvements

- Real backend (Node.js + MongoDB) for data persistence
- User authentication and role-based access control
- Infinite scrolling option
- Export to CSV functionality
- Unit tests with Vitest + React Testing Library
- Dark mode support

## API Reference

Base URL: `https://jsonplaceholder.typicode.com/users`

| Method | Action |
|--------|--------|
| GET /users | Fetch all users |
| POST /users | Create a user (simulated) |
| PUT /users/:id | Update a user (simulated) |
| DELETE /users/:id | Delete a user (simulated) |
