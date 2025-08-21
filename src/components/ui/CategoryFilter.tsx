// src/components/ui/CategoryFilter.tsx
"use client";

import { useState } from 'react';
import { Home, Flame, Mountain, Umbrella, Building2 } from 'lucide-react';

const categories = [
  { name: 'All', icon: <Home size={20} /> },
  { name: 'Trending', icon: <Flame size={20} /> },
  { name: 'Mountains', icon: <Mountain size={20} /> },
  { name: 'Beachfront', icon: <Umbrella size={20} /> },
  { name: 'Cities', icon: <Building2 size={20} /> },
];

const CategoryFilter = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="flex space-x-6 overflow-x-auto py-4">
      {categories.map((category) => (
        <button
          key={category.name}
          onClick={() => setActiveCategory(category.name)}
          className={`flex flex-col items-center space-y-2 group flex-shrink-0
            ${activeCategory === category.name
              ? 'text-black font-semibold'
              : 'text-gray-500 hover:text-black'
            }`}
        >
          {category.icon}
          <span className="text-sm">{category.name}</span>
          <div
            className={`h-0.5 w-full bg-black transition-transform duration-300 scale-x-0 group-hover:scale-x-100
              ${activeCategory === category.name ? 'scale-x-100' : ''}`}
          />
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;