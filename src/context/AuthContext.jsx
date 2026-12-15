import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

const USERS_KEY = 'campus_users';
const SESSION_KEY = 'campus_auth_user';
const CURRENT_USER_KEY = 'campus_current_user';

const readJson = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readJson(USERS_KEY, []));
  const [currentUser, setCurrentUser] = useState(() => readJson(SESSION_KEY, null));

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [currentUser]);

  const register = (account) => {
    const email = account.email.trim().toLowerCase();
    if (users.some((user) => user.email.toLowerCase() === email)) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: account.name.trim(),
      email,
      studentId: account.studentId.trim(),
      department: account.department.trim(),
      password: account.password,
      role: account.role === 'admin' ? 'admin' : 'student',
      createdAt: new Date().toISOString(),
    };

    setUsers((previous) => [...previous, newUser]);
    setCurrentUser(newUser);
    return newUser;
  };

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(
      (candidate) =>
        candidate.email.toLowerCase() === normalizedEmail &&
        candidate.password === password
    );

    if (!user) {
      throw new Error('Invalid email or password.');
    }

    setCurrentUser(user);
    return user;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider
      value={{ users, currentUser, register, login, logout, isAuthenticated: !!currentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
