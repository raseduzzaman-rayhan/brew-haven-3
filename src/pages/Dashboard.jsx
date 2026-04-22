import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Package, User, Mail, Calendar, Clock, ShoppingBag } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/user');
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setOrders([]);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchOrders();
  }, [user]);

  if (!user) return <div className="text-center py-20">Please login to view dashboard.</div>;

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border-t-8 border-coffee-brown flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 bg-coffee-light rounded-full flex items-center justify-center text-coffee-medium border-4 border-coffee-brown/10">
          <User className="w-12 h-12" />
        </div>
        <div className="space-y-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-coffee-brown">{user.name}</h1>
          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-500">
            <Mail className="w-4 h-4" /> {user.email}
          </div>
          <div className="badge badge-outline badge-primary mt-2">Loyalty Level: Gold Roasted</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-coffee-brown flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" /> My Recent Orders
          </h2>
          
          {loading ? (
            <div className="flex justify-center py-10"><span className="loading loading-spinner text-primary"></span></div>
          ) : orders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl shadow-sm text-center border-2 border-dashed border-gray-200">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400">You haven't ordered anything yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order._id} className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-coffee-medium flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="space-y-1">
                    <div className="font-bold flex items-center gap-2">
                      Order #{order._id.slice(-6).toUpperCase()}
                      <span className={`badge badge-sm ${
                        order.status === 'delivered' ? 'badge-success' : 
                        order.status === 'pending' ? 'badge-warning' : 'badge-ghost'
                      } text-white`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex flex-col items-center md:items-end">
                    <div className="font-bold text-lg">${order.totalPrice.toFixed(2)}</div>
                    <div className="text-xs text-gray-400">{order.products.length} items</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h3 className="font-bold text-xl mb-4 text-coffee-brown">Account Activity</h3>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-coffee-light">
              <div className="flex gap-4 relative">
                <div className="w-6 h-6 bg-coffee-brown rounded-full border-4 border-white shadow-sm z-10"></div>
                <div>
                  <p className="text-sm font-bold">New Account Created</p>
                  <p className="text-xs text-gray-400">Welcome to Brew Haven!</p>
                </div>
              </div>
              {orders.length > 0 && (
                <div className="flex gap-4 relative">
                  <div className="w-6 h-6 bg-coffee-medium rounded-full border-4 border-white shadow-sm z-10"></div>
                  <div>
                    <p className="text-sm font-bold">First Order Placed</p>
                    <p className="text-xs text-gray-400">You officially started your coffee journey.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
