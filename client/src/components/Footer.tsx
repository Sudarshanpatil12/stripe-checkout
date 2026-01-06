import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">Darshan Store</h2>
          <p className="text-sm">
            Your one-stop shop for quality products at affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-green-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/categories"
                className="hover:text-green-400 transition">
                Categories
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="hover:text-green-400 transition">
                Cart
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-green-400 transition">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="hover:text-green-400 transition">
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="hover:text-green-400 transition">
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="hover:text-green-400 transition">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Darshan Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
