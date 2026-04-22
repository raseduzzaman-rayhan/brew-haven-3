import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2, X, Upload } from 'lucide-react';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Hot',
    description: '',
    image: ''
  });

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setProducts([]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      image: product.image
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, formData);
      } else {
        await api.post('/products', formData);
      }
      setShowModal(false);
      setEditingProduct(null);
      setFormData({ name: '', price: '', category: 'Hot', description: '', image: '' });
      fetchProducts();
    } catch (err) {
      alert("Operation failed.");
    }
  };

  const categories = ['Hot', 'Cold', 'Espresso', 'Latte'];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-coffee-brown">Manage Products</h1>
        <button 
          onClick={() => { setEditingProduct(null); setShowModal(true); }}
          className="btn btn-primary rounded-full gap-2"
        >
          <Plus className="w-5 h-5" /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <table className="table w-full">
          <thead>
            <tr className="bg-gray-50 text-coffee-brown">
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="text-center py-10"><span className="loading loading-spinner"></span></td></tr>
            ) : products.map(product => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td>
                  <div className="flex items-center gap-4">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                    <div className="font-bold">{product.name}</div>
                  </div>
                </td>
                <td><div className="badge badge-outline">{product.category}</div></td>
                <td className="font-bold">${product.price.toFixed(2)}</td>
                <td className="text-right flex justify-end gap-2">
                  <button onClick={() => handleEdit(product)} className="btn btn-ghost btn-sm text-info"><Edit2 className="w-4 h-4"/></button>
                  <button onClick={() => handleDelete(product._id)} className="btn btn-ghost btn-sm text-error"><Trash2 className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box bg-white rounded-3xl max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-2xl text-coffee-brown">{editingProduct ? 'Edit' : 'Add'} Product</h3>
              <button onClick={() => setShowModal(false)} className="btn btn-ghost btn-circle"><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label text-sm font-bold">Product Name</label>
                  <input type="text" className="input input-bordered" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="form-control">
                  <label className="label text-sm font-bold">Price ($)</label>
                  <input type="number" step="0.01" className="input input-bordered" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                </div>
              </div>
              <div className="form-control">
                <label className="label text-sm font-bold">Category</label>
                <select className="select select-bordered" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-control">
                <label className="label text-sm font-bold">Description</label>
                <textarea className="textarea textarea-bordered h-24" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required></textarea>
              </div>
              <div className="form-control">
                <label className="label text-sm font-bold">Image URL</label>
                <input type="text" className="input input-bordered" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} placeholder="https://..." required />
              </div>
              <div className="modal-action">
                <button type="submit" className="btn btn-primary rounded-full px-10 w-full">{editingProduct ? 'Update' : 'Create'} Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
