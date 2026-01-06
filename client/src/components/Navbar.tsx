import { MenuIcon, ShoppingCartIcon } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';

const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <img
          src="/image.png"
          alt="logo"
          className="h-10 w-10"
        />
        <h1 className="font-bold text-2xl tracking-wide text-gray-800">
          Darshan <span className="text-orange-600">Store</span>
        </h1>
      </div>

      {/* Center: Nav Links (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
        <Link
          to="/"
          className="hover:text-green-600 transition">
          Home
        </Link>
      </div>

      {/* Right: Cart + Mobile Menu */}
      <div className="flex items-center gap-4">
        {/* Cart */}
        <Link
          to="/cart"
          className="relative">
          <ShoppingCartIcon className="h-7 w-7 text-gray-700 hover:text-green-600 transition" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.length}
            </span>
          )}
        </Link>

        {/* Mobile Menu Icon */}
        <button className="md:hidden">
          <MenuIcon className="h-7 w-7 text-gray-700 hover:text-green-600 transition" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
