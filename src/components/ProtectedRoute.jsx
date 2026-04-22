import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex justify-center py-20"><span className="loading loading-spinner text-primary"></span></div>;
  
  return user ? children : <Navigate to="/login" />;
};

export const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex justify-center py-20"><span className="loading loading-spinner text-primary"></span></div>;

  if (user && user.role === 'admin') {
    return children;
  }

  return <Navigate to="/" />;
};
