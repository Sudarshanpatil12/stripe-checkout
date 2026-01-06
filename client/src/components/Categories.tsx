import React from 'react';
import { useNavigate } from 'react-router-dom';

const cats = [
  { slug: 'smartphones', name: 'Smartphones', emoji: '📱' },
  { slug: 'fragrances', name: 'Fragrances', emoji: '🌸' },
  { slug: 'furniture', name: 'Furniture', emoji: '🛋️' },
  { slug: 'groceries', name: 'Groceries', emoji: '🛒' },
  { slug: 'home-decoration', name: 'Home Decoration', emoji: '🏡' },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
      {cats.map(cat => (
        <div
          key={cat.slug}
          onClick={() => navigate('/?cat=' + cat.slug)}
          className="cursor-pointer flex items-center gap-2 px-5 py-3 rounded-2xl shadow-md bg-white hover:bg-green-100 hover:scale-105 transition-transform duration-200">
          <span className="text-xl">{cat.emoji}</span>
          <p className="font-medium text-gray-700">{cat.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Categories;
