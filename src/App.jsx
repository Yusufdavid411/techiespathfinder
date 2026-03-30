import React from 'react';
import './App.css';
import PublicLayout from './layouts/PublicLayout';
import UserLayout from './layouts/UserLayout';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter as Router } from 'react-router-dom';
import useAuth from './hooks/useAuth';

const AppContent = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <UserLayout>
      <AppRoutes />
    </UserLayout>
  ) : (
    <PublicLayout>
      <AppRoutes />
    </PublicLayout>
  );
};

const App = () => {
  return (
    <div className="App">
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </div>
  );
};

export default App;
