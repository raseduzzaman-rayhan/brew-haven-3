import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="card bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <figure className="px-4 pt-4 relative group">
        <img 
          src={product.image || 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=500&auto=format'} 
          alt={product.name} 
          className="rounded-xl h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute top-6 right-6 badge badge-secondary">{product.category}</div>
      </figure>
      <div className="card-body">
        <div className="flex justify-between items-start">
          <h2 className="card-title text-coffee-brown">{product.name}</h2>
          <span className="font-bold text-lg text-coffee-medium">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-sm line-clamp-2 text-gray-600">{product.description}</p>
        <div className="flex items-center gap-1 text-yellow-500 my-2">
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4" />
          <span className="text-gray-400 text-xs ml-1">(4.0)</span>
        </div>
        <div className="card-actions justify-end mt-4">
          <Link to={`/product/${product._id}`} className="btn btn-ghost btn-sm">Details</Link>
          <button 
            onClick={() => addToCart(product)}
            className="btn btn-primary btn-sm rounded-full gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
