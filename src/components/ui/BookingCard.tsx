// src/components/ui/BookingCard.tsx
"use client";
import React from 'react';

interface BookingCardProps {
  pricePerNight: number;
  rating: number;
}

const BookingCard: React.FC<BookingCardProps> = ({ pricePerNight, rating }) => {
  return (
    <div className="sticky top-28 border rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <span className="text-2xl font-bold">${pricePerNight}</span>
          <span className="text-gray-600"> / night</span>
        </div>
        <div className="flex items-center space-x-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="font-semibold">{rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="border rounded-lg p-3 mb-4">
        {/* Date and Guest inputs will go here */}
        <p className="text-center text-gray-500 text-sm">Date & Guest selectors coming soon!</p>
      </div>
      <button className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors">
        Book Now
      </button>
      <p className="text-center text-xs text-gray-500 mt-4">You won't be charged yet</p>
    </div>
  );
};

export default BookingCard;