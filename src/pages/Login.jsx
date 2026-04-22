import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Coffee } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await loginWithGoogle();
      // Need backend sync for proper token, but for now redirect
      navigate('/dashboard');
    } catch (err) {
      alert("Google login failed.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="card bg-white shadow-xl p-8 rounded-3xl border-t-8 border-coffee-brown">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-coffee-light rounded-2xl flex items-center justify-center text-coffee-medium mb-4">
            <Coffee className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-coffee-brown">Welcome Back</h1>
          <p className="text-gray-400">Login to your Brew Haven account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label"><span className="label-text">Email Address</span></label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="input input-bordered w-full pl-10" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text">Password</span></label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="input input-bordered w-full pl-10" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full rounded-full gap-2 mt-4">
            <LogIn className="w-5 h-5" /> Login
          </button>
        </form>

        <div className="divider my-8">OR</div>

        <button 
          onClick={handleGoogleSignIn}
          className="btn btn-outline w-full rounded-full gap-2"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
          Continue with Google
        </button>

        <p className="text-center mt-8 text-sm">
          Don't have an account? <Link to="/register" className="text-coffee-medium font-bold hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
