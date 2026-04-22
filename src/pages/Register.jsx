import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, Coffee } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      alert("Account created successfully!");
      navigate('/dashboard');
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="card bg-white shadow-xl p-8 rounded-3xl border-t-8 border-coffee-medium">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-coffee-light rounded-2xl flex items-center justify-center text-coffee-medium mb-4">
            <Coffee className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-coffee-brown">Join Brew Haven</h1>
          <p className="text-gray-400">Start your premium coffee journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label"><span className="label-text">Full Name</span></label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="John Doe" 
                className="input input-bordered w-full pl-10" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>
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
                placeholder="Min. 6 characters" 
                className="input input-bordered w-full pl-10" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full rounded-full gap-2 mt-4">
            <UserPlus className="w-5 h-5" /> Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-sm">
          Already have an account? <Link to="/login" className="text-coffee-medium font-bold hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
