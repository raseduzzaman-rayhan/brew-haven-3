import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth, googleProvider } from '../services/firebase';
import { signInWithPopup, onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // If logged in via firebase, we might need to sync with our backend user
          // For simplicity, we assume login via our backend also handles this
          // But if using social login, we'd call a backend endpoint to get/create user and JWT
          const token = localStorage.getItem('token');
          if (token) {
            const { data } = await api.get(`/users/${firebaseUser.email}`);
            setUser({ ...firebaseUser, ...data });
          } else {
            setUser(firebaseUser);
          }
        } catch (err) {
          console.error("Auth sync error", err);
          setUser(firebaseUser);
        }
      } else {
        setUser(null);
        localStorage.removeItem('token');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    // Also sign in to firebase if needed, but here we prioritize our backend JWT
    setUser(data.user);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('token', data.token);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem('token');
    setUser(null);
  };

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const { data } = await api.post('/auth/google-sync', { 
      email: result.user.email, 
      name: result.user.displayName 
    });
    localStorage.setItem('token', data.token);
    setUser(data.user);
    return data.user;
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout, loginWithGoogle }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
