import React from 'react';
import { Coffee, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer p-10 bg-coffee-brown text-white/80">
      <nav>
        <h6 className="footer-title">Services</h6>
        <a className="link link-hover">Direct Delivery</a>
        <a className="link link-hover">Event Catering</a>
        <a className="link link-hover">Coffee Subscription</a>
        <a className="link link-hover">Wholesale</a>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Sourcing</a>
        <a className="link link-hover">Our Story</a>
      </nav>
      <nav>
        <h6 className="footer-title">Legal</h6>
        <a className="link link-hover">Terms of use</a>
        <a className="link link-hover">Privacy policy</a>
        <a className="link link-hover">Cookie policy</a>
      </nav>
      <aside className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-2xl font-bold text-white">
          <Coffee className="w-8 h-8" />
          <span>Brew Haven</span>
        </div>
        <p>Serving the finest brews since 2024.<br/>Premium coffee for premium people.</p>
        <div className="flex gap-4">
          <Instagram className="w-6 h-6 cursor-pointer hover:text-white" />
          <Twitter className="w-6 h-6 cursor-pointer hover:text-white" />
          <Facebook className="w-6 h-6 cursor-pointer hover:text-white" />
        </div>
      </aside>
    </footer>
  );
};

export default Footer;
