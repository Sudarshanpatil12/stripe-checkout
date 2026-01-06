import type { IProduct } from '@/types';
import React from 'react';
import { Button } from './ui/button';
import { Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const ProductCard = ({ product }: { product: IProduct }) => {
  const { cartItems, changeQuantity } = useCart();

  const quantity =
    cartItems.find(item => item.productId === product.id)?.quantity || 0;

  return (
    <div className="flex flex-col gap-3 w-[280px] bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Full image */}
      <img
        src={product.images[0]}
        alt={product.title}
        className="w-full object-cover"
      />

      {/* Content */}
      <div className="p-3 flex flex-col gap-2">
        {/* Title */}
        <h3 className="font-semibold text-lg text-gray-800 truncate">
          {product.title}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {product.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Price */}
        <p className="text-lg font-bold text-gray-900">₹{product.price}</p>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>

        {/* Cart Controls */}
        {quantity > 0 ? (
          <div className="flex items-center gap-3 mt-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => changeQuantity('decrement', product)}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="font-medium">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => changeQuantity('increment', product)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button
            className="mt-2 w-full"
            onClick={() => changeQuantity('increment', product)}>
            Add to Cart
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
