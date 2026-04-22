import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Star, MessageSquare, ChevronLeft, Send } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
      const { data: reviewData } = await api.get(`/reviews/${id}`);
      setReviews(reviewData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login to write a review");
    try {
      await api.post('/reviews', { ...newReview, productId: id });
      setNewReview({ rating: 5, comment: '' });
      fetchProduct();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-96">
      <span className="loading loading-spinner size-12 text-primary"></span>
    </div>
  );

  if (!product) return <div>Product not found.</div>;

  return (
    <div className="space-y-12">
      <Link to="/menu" className="btn btn-ghost gap-2">
        <ChevronLeft className="w-4 h-4" /> Back to Menu
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-8 rounded-3xl shadow-sm">
        <div className="aspect-square overflow-hidden rounded-2xl shadow-inner">
          <img 
            src={product.image || 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=800&auto=format'} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <div className="badge badge-primary mb-2">{product.category}</div>
            <h1 className="text-4xl font-bold text-coffee-brown">{product.name}</h1>
            <div className="flex items-center gap-2 text-yellow-500 mt-2">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5" />
              <span className="text-gray-500 ml-2">({reviews.length} reviews)</span>
            </div>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>
          
          <div className="text-3xl font-bold text-coffee-medium">${product.price.toFixed(2)}</div>

          <div className="divider"></div>

          <button 
            onClick={() => addToCart(product)}
            className="btn btn-primary btn-lg rounded-full w-full gap-2 text-lg"
          >
            <ShoppingCart className="w-6 h-6" /> Add to Order
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-white p-8 rounded-3xl shadow-sm space-y-8">
        <div className="flex items-center gap-2 text-2xl font-bold text-coffee-brown">
          <MessageSquare className="w-6 h-6" />
          Customer Reviews
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Review form */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Leave a Review</h3>
            {user ? (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">Rating:</span>
                  <div className="rating">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <input 
                        key={val}
                        type="radio" 
                        name="rating" 
                        className="mask mask-star-2 bg-yellow-400" 
                        checked={newReview.rating === val}
                        onChange={() => setNewReview({ ...newReview, rating: val })}
                      />
                    ))}
                  </div>
                </div>
                <textarea 
                  className="textarea textarea-bordered w-full h-32" 
                  placeholder="Share your experience with this brew..."
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  required
                ></textarea>
                <button type="submit" className="btn btn-primary rounded-full px-8 gap-2">
                  <Send className="w-4 h-4" /> Submit Review
                </button>
              </form>
            ) : (
              <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300 text-center">
                <p className="text-gray-500 mb-4">You need to be logged in to share a review.</p>
                <Link to="/login" className="btn btn-sm btn-outline rounded-full">Login now</Link>
              </div>
            )}
          </div>

          {/* Review list */}
          <div className="space-y-6">
            {reviews.length === 0 ? (
              <p className="text-gray-400 italic">No reviews yet. Be the first to try it!</p>
            ) : (
              reviews.map((review, i) => (
                <div key={i} className="border-b pb-6 last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-coffee-brown">{review.userEmail}</span>
                    <div className="rating rating-xs">
                      {[1, 2, 3, 4, 5].map((r) => (
                        <div key={r} className={`mask mask-star-2 ${r <= review.rating ? 'bg-yellow-400' : 'bg-gray-200'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{review.comment}"</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
