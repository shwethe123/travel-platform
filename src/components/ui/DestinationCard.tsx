// src/components/ui/DestinationCard.tsx
import React from 'react';
import Image from 'next/image';
import { Destination } from '@/lib/dummy-data';
import Link from 'next/link';

// Star Icon component
const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <Link href={`/destinations/${destination.id}`} className="group cursor-pointer">
      {/* Image Block */}
      <div className="relative w-full h-72 overflow-hidden rounded-xl mb-3">
        <Image
          src={destination.imageUrl}
          alt={destination.location}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Text Content Block - This should appear only ONCE */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800">{destination.location}, {destination.country}</h3>
          <p className="text-sm text-gray-500">{destination.distance}</p>
          <p className="mt-1">
            <span className="font-semibold">${destination.pricePerNight}</span>
            <span className="text-gray-600"> / night</span>
          </p>
        </div>
        <div className="flex items-center space-x-1 flex-shrink-0">
          <StarIcon />
          <span className="text-sm text-gray-600">{destination.rating.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;