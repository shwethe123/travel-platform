// src/components/ui/VehicleCard.tsx
import React from 'react';
import Image from 'next/image';
import { Vehicle } from '@/lib/dummy-vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-56">
        <Image
          src={vehicle.imageUrl}
          alt={vehicle.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold">{vehicle.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{vehicle.type}</p>
        <div className="flex justify-between items-center text-sm text-gray-700 mb-4">
          <span>Seats: {vehicle.seats}</span>
          <span>Transmission: {vehicle.transmission}</span>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-800">${vehicle.pricePerDay}</span>
          <span className="text-gray-600">/day</span>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;