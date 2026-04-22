import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { ShoppingBag, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders');
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setOrders([]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}`, { status });
      fetchOrders();
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <span className="badge badge-warning text-white">Pending</span>;
      case 'preparing': return <span className="badge badge-info text-white">Preparing</span>;
      case 'shipped': return <span className="badge badge-secondary text-white">Shipped</span>;
      case 'delivered': return <span className="badge badge-success text-white">Delivered</span>;
      default: return <span className="badge badge-ghost">{status}</span>;
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-coffee-brown flex items-center gap-2">
        <ShoppingBag className="w-8 h-8" /> All Orders Management
      </h1>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="flex justify-center py-20"><span className="loading loading-spinner loading-lg"></span></div>
        ) : orders.map(order => (
          <div key={order._id} className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-coffee-medium flex flex-col lg:flex-row justify-between gap-6">
            <div className="space-y-2 flex-grow">
              <div className="flex items-center gap-3">
                <span className="font-bold text-lg">Order #{order._id.slice(-6).toUpperCase()}</span>
                {getStatusBadge(order.status)}
              </div>
              <p className="text-sm text-gray-500">Customer: <span className="font-semibold">{order.userEmail}</span></p>
              <div className="flex flex-wrap gap-2 mt-4">
                {order.products.map((item, i) => (
                  <div key={i} className="badge badge-ghost gap-1 flex items-center">
                    {item.productId ? item.productId.name : 'Unknown'} x {item.quantity}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-end justify-between gap-4">
              <div className="text-2xl font-bold text-coffee-brown">${order.totalPrice.toFixed(2)}</div>
              <div className="join join-horizontal lg:join-vertical">
                <button 
                  onClick={() => updateStatus(order._id, 'preparing')}
                  className={`btn btn-xs join-item ${order.status === 'preparing' ? 'btn-active' : ''}`}
                >
                  Prepare
                </button>
                <button 
                  onClick={() => updateStatus(order._id, 'shipped')}
                  className={`btn btn-xs join-item ${order.status === 'shipped' ? 'btn-active' : ''}`}
                >
                  Ship
                </button>
                <button 
                  onClick={() => updateStatus(order._id, 'delivered')}
                  className={`btn btn-xs join-item ${order.status === 'delivered' ? 'btn-active' : ''}`}
                >
                  Deliver
                </button>
                <button 
                  onClick={() => updateStatus(order._id, 'cancelled')}
                  className="btn btn-xs btn-error join-item"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}

        {orders.length === 0 && !loading && (
          <div className="bg-white p-20 rounded-3xl shadow-sm text-center border-2 border-dashed">
            <p className="text-gray-400">No orders currently in the system.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageOrders;
