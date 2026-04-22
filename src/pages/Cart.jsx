import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CreditCard } from 'lucide-react';
import api from '../services/api';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      alert("Please login to checkout");
      navigate('/login');
      return;
    }

    try {
      const orderData = {
        products: cartItems.map(item => ({
          productId: item._id,
          quantity: item.quantity,
          price: item.price
        })),
        totalPrice: total
      };
      await api.post('/orders', orderData);
      alert("Order placed successfully! (Cash on Delivery / Mock Payment)");
      clearCart();
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert("Failed to place order.");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm space-y-6">
        <div className="w-24 h-24 bg-coffee-light rounded-full flex items-center justify-center text-coffee-medium">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold text-coffee-brown">Your Cart is Empty</h2>
        <p className="text-gray-500">Looks like you haven't added any brews to your cart yet.</p>
        <Link to="/menu" className="btn btn-primary rounded-full px-10">Start Ordering</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-3xl font-bold text-coffee-brown flex items-center gap-2">
          <ShoppingBag className="w-8 h-8" /> Shopping Cart
        </h1>
        
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr className="bg-gray-50">
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map(item => (
                <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                  <td>
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div>
                        <div className="font-bold">{item.name}</div>
                        <div className="text-xs text-gray-400 capitalize">{item.category}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="btn btn-xs btn-circle btn-outline"><Minus className="w-3 h-3"/></button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="btn btn-xs btn-circle btn-outline"><Plus className="w-3 h-3"/></button>
                    </div>
                  </td>
                  <td className="font-bold text-coffee-medium">${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button onClick={() => removeFromCart(item._id)} className="btn btn-ghost btn-sm text-error">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border-t-8 border-coffee-brown">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-success">
              <span>Delivery Fee</span>
              <span>FREE</span>
            </div>
            <div className="divider"></div>
            <div className="flex justify-between text-2xl font-bold text-coffee-brown">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="btn btn-primary btn-lg w-full rounded-full gap-2 mt-6"
            >
              <CreditCard className="w-6 h-6" />
              Checkout Now
            </button>
            <p className="text-center text-xs text-gray-400 mt-4 italic">
              Powered by Brew Haven Secure Payment Mock
            </p>
          </div>
        </div>
        
        <Link to="/menu" className="flex items-center justify-center gap-2 text-coffee-brown hover:underline">
          <ArrowRight className="w-4 h-4 rotate-180" /> Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Cart;
