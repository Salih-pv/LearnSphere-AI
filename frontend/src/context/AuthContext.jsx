import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Muhammed Salih P V',
    email: 'pvmuhammedsalih07@gmail.com',
    role: 'student',
    studentCode: '310625104219',
    semester: 'Sem 3 • CSE',
    gpa: 3.82
  });

  const [activePortal, setActivePortal] = useState('student');

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('learnsphere_token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('learnsphere_token');
  };

  const switchPortal = (portal) => {
    setActivePortal(portal);
  };

  return (
    <AuthContext.Provider value={{ user, activePortal, login, logout, switchPortal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
