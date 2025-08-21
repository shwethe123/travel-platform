// src/components/ui/FilterSidebar.tsx
"use client";
import React from 'react';

const FilterSidebar = () => {
  return (
    <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
      <div className="sticky top-24 border rounded-lg p-6 bg-white shadow-sm">
        <h3 className="text-xl font-semibold mb-6">Filters</h3>

        {/* Vehicle Type Filter */}
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Vehicle Type</h4>
          <div className="space-y-2">
            {['Sedan', 'SUV', 'Convertible', 'Luxury'].map((type) => (
              <label key={type} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500" />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Price Range ($/day)</h4>
          <input 
            type="range" 
            min="50" 
            max="300" 
            defaultValue="300"
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>$50</span>
            <span>$300</span>
          </div>
        </div>

        {/* Transmission Filter */}
        <div>
          <h4 className="font-semibold mb-3">Transmission</h4>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="transmission" className="h-4 w-4 text-red-600 focus:ring-red-500" />
              <span>Automatic</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="transmission" className="h-4 w-4 text-red-600 focus:ring-red-500" />
              <span>Manual</span>
            </label>
          </div>
        </div>
        
      </div>
    </aside>
  );
};

export default FilterSidebar;