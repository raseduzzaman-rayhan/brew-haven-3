import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Coffee, ArrowRight, ShieldCheck, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products');
        if (Array.isArray(data)) {
          setFeatured(data.slice(0, 3));
        } else {
          setFeatured([]);
        }
      } catch (err) {
        console.error(err);
        setFeatured([]);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="hero min-h-[80vh] relative overflow-hidden rounded-3xl" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format)' }}>
        <div className="hero-overlay bg-black/50"></div>
        <div className="hero-content text-center text-white">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h1 className="mb-5 text-6xl font-bold font-serif leading-tight">Better Coffee,<br/><span className="text-coffee-medium decoration-wavy underline italic">Better Mornings.</span></h1>
            <p className="mb-8 text-xl font-light opacity-90">Every cup at Brew Haven is a masterpiece, crafted with passion and roasted to perfection. Wake up your senses with our artisanal blends.</p>
            <div className="flex gap-4 justify-center">
              <Link to="/menu" className="btn btn-primary btn-lg rounded-full px-8 gap-2">
                Order Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/register" className="btn btn-outline btn-lg rounded-full px-8 text-white hover:bg-white hover:text-black">
                Join Community
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Info */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border-t-4 border-coffee-brown">
          <ShieldCheck className="w-12 h-12 text-coffee-medium mb-4" />
          <h3 className="text-xl font-bold mb-2">Artisan Quality</h3>
          <p className="text-gray-500">Sourced from top-tier ethical farms across the global coffee belt.</p>
        </div>
        <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border-t-4 border-coffee-medium">
          <MapPin className="w-12 h-12 text-coffee-medium mb-4" />
          <h3 className="text-xl font-bold mb-2">Ethical Sourcing</h3>
          <p className="text-gray-500">Supporting local farmers through direct fair trade partnerships.</p>
        </div>
        <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border-t-4 border-coffee-brown">
          <Clock className="w-12 h-12 text-coffee-medium mb-4" />
          <h3 className="text-xl font-bold mb-2">Morning Routine</h3>
          <p className="text-gray-500">Fast service to ensure your morning ritual starts exactly on time.</p>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-coffee-brown">Guest Favorites</h2>
            <p className="text-coffee-medium mt-2">Discover what our community is loving right now.</p>
          </div>
          <Link to="/menu" className="link link-hover text-coffee-brown font-semibold flex items-center gap-1">
            Browse full menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
          {featured.length === 0 && (
            <div className="col-span-3 text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400">Coffee beans are being roasted... check back shortly!</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-coffee-brown rounded-3xl p-12 text-white">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Jessica R.", text: "The best espresso in the city. The crema is always perfect and the staff is wonderful.", role: "Regular Customer" },
            { name: "Michael T.", text: "I love the vibe here. It's the perfect place to work or catch up with friends. And the Oat Latte is life-changing.", role: "Digital Nomad" },
            { name: "Sarah L.", text: "Ethical coffee that actually tastes amazing. I subscribe to their monthly beans delivery too!", role: "Coffee Enthusiast" }
          ].map((item, i) => (
            <div key={i} className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <p className="italic mb-4 font-light opacity-90 text-lg">"{item.text}"</p>
              <div className="flex flex-col">
                <span className="font-bold">{item.name}</span>
                <span className="text-sm opacity-60">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
