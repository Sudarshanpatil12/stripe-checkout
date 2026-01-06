import React, { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { calculateTotal } from '@/lib/utils';
import api from '@/lib/axios';
import { useCart } from '@/context/CartContext';

const CheckoutForm = () => {
  const { cartItems } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const totalAmount = calculateTotal(cartItems);

  const handleCheckout: React.FormEventHandler<HTMLFormElement> = async e => {
    e.preventDefault();
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const { email } = Object.fromEntries(formData);

    try {
      setIsLoading(true);

      const { data } = await api.post('/stripe/create-checkout-session', {
        orderItems: cartItems,
        email,
        totalAmount,
      });

      if (data?.url) {
        window.location.href = data.url;
      } else {
        setErrorMsg('Failed to create checkout session.');
      }
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-[360px] bg-white shadow-md rounded-lg p-4">
      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center pb-1 border-b">
          <p className="font-medium">Total:</p>
          <p className="font-semibold">₹{totalAmount}</p>
        </div>
      </div>

      <form
        onSubmit={handleCheckout}
        className="space-y-3">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="email"
            className="text-sm font-medium text-gray-700">
            Email address
          </label>
          <Input
            type="email"
            required
            name="email"
            placeholder="john@gmail.com"
            className="border rounded-md px-3 py-2"
          />
        </div>

        {errorMsg && <p className="text-red-600 text-sm mt-1">{errorMsg}</p>}

        <Button
          className="w-full mt-3"
          disabled={isLoading}
          type="submit">
          {isLoading ? 'Processing...' : 'Checkout'}
        </Button>
      </form>
    </div>
  );
};

export default CheckoutForm;
