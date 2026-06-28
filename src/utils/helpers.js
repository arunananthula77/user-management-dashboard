import { DEPARTMENTS } from './constants';

export const mapApiUser = (user) => {
  const nameParts = user.name.split(' ');
  return {
    id: user.id,
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    email: user.email,
    department: DEPARTMENTS[user.id % DEPARTMENTS.length],
  };
};

export const generateId = (users) => {
  if (!users.length) return 1;
  return Math.max(...users.map((u) => u.id)) + 1;
};
