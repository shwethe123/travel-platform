// src/app/rent-a-car/page.tsx
"use client"; // FlipWords uses client-side hooks, so we need this
import FilterSidebar from '@/components/ui/FilterSidebar';
import VehicleCard from '@/components/ui/VehicleCard';
import { vehicles } from '@/lib/dummy-vehicles';
import { FlipWords } from '@/components/react-bits/FlipWords';

export default function RentACarPage() {
  // Define the 'words' array before using it
  const words = ["Perfect", "Affordable", "Reliable", "Clean"];

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Top Section with Title and Search */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">
          Find Your <FlipWords words={words} /> Rental Car
        </h1>
        <p className="text-gray-600">Explore a wide range of vehicles for any adventure.</p>
      </section>

      {/* Main content with Sidebar and Grid */}
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Left Column: Filter Sidebar */}
        <FilterSidebar />

        {/* Right Column: Vehicle Grid */}
        <div className="flex-grow">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
            {/* Duplicate the list to show more cards for layout testing */}
            {vehicles.map((vehicle) => (
              <VehicleCard key={`${vehicle.id}-clone`} vehicle={{...vehicle, id: vehicle.id + 10}} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}