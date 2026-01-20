import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext({
  isAuthenticated: false,
  login: () => console.warn('login called but no AuthProvider found'),
  signup: () => console.warn('signup called but no AuthProvider found'),
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('authToken');
  });

  const login = () => {
    localStorage.setItem('authToken', 'fake-auth-token-' + Date.now());
    setIsAuthenticated(true);
  };

  const signup = () => {
    localStorage.setItem('authToken', 'fake-auth-token-' + Date.now());
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const value = { isAuthenticated, login, signup, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};