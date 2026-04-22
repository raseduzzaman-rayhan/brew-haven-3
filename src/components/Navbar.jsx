import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, LogOut, Coffee, Menu as MenuIcon, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isAdmin = user && user.role === 'admin';

  return (
    <div className="navbar bg-white shadow-sm px-4 lg:px-12 sticky top-0 z-50">
      <div className="navbar-start">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-coffee-brown">
          <Coffee className="w-8 h-8" />
          <span className="hidden sm:inline">Brew Haven</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          {isAdmin && (
            <>
              <li><Link to="/admin/products" className="text-coffee-medium font-semibold">Admin Panel</Link></li>
              <li><Link to="/admin/orders">Manage Orders</Link></li>
            </>
          )}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        {/* Mobile Menu */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <MenuIcon />
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            {isAdmin && (
              <>
                <li><Link to="/admin/products">Admin Products</Link></li>
                <li><Link to="/admin/orders">Manage Orders</Link></li>
              </>
            )}
          </ul>
        </div>

        {/* Cart */}
        <Link to="/cart" className="btn btn-ghost btn-circle">
          <div className="indicator">
            <ShoppingCart className="w-5 h-5" />
            {cartItems.length > 0 && (
              <span className="badge badge-xs badge-primary indicator-item">{cartItems.length}</span>
            )}
          </div>
        </Link>

        {/* User Auth */}
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar border-coffee-brown/20 border">
              <div className="w-10 rounded-full flex items-center justify-center bg-coffee-brown text-white">
                <User />
              </div>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm rounded-full px-6">Register</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
