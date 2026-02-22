import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );
  const [isDoctor, setIsDoctor] = useState(
    localStorage.getItem('isDoctor') === 'true'
  );

  const login = (userData, doctorFlag, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('isDoctor', doctorFlag);
    setUser(userData);
    setIsDoctor(doctorFlag);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setIsDoctor(false);
  };

  return (
    <AuthContext.Provider value={{ user, isDoctor, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);