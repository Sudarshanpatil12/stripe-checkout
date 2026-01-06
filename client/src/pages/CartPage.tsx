import CartItemCard from '@/components/CartItemCard';
import CheckoutForm from '@/components/CheckoutForm';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const CartPage = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <div className="sticky top-0 bg-white z-10 shadow">
        <Navbar />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 md:px-12 py-10">
        {cartItems.length === 0 ? (
          // Empty cart state
          <div className="flex flex-col items-center justify-center text-center mt-20">
            <ShoppingCart className="h-16 w-16 text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-6">
              Looks like you haven’t added anything yet.
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/')}
              className="bg-green-600 hover:bg-green-700">
              Browse Products
            </Button>
          </div>
        ) : (
          // Cart items + checkout
          <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl mx-auto">
            {/* Cart Items */}
            <div className="flex-1 flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Shopping Cart
              </h2>
              {cartItems.map(item => (
                <CartItemCard
                  key={item.productId}
                  cartItem={item}
                />
              ))}
            </div>

            {/* Checkout Form */}
            <div className="w-full lg:w-[360px]">
              <div className="bg-white shadow-md rounded-lg p-6 sticky top-24">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Checkout
                </h2>
                <CheckoutForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
