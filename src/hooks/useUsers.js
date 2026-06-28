import { useState, useEffect } from 'react';
import { getUsers } from '../api/userService';
import { mapApiUser } from '../utils/helpers';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((response) => {
        setUsers(response.data.map(mapApiUser));
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to fetch users from the server. Please verify your connection and try again.');
        setLoading(false);
      });
  }, []);

  return { users, setUsers, loading, error, setError };
};
