// src/lib/dummy-vehicles.ts
export interface Vehicle {
    id: number;
    name: string;
    type: 'Sedan' | 'SUV' | 'Convertible' | 'Luxury';
    imageUrl: string;
    pricePerDay: number;
    seats: number;
    transmission: 'Auto' | 'Manual';
  }
  
  export const vehicles: Vehicle[] = [
    {
      id: 1,
      name: 'Toyota Camry',
      type: 'Sedan',
      imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop',
      pricePerDay: 55,
      seats: 5,
      transmission: 'Auto',
    },
    {
      id: 2,
      name: 'Ford Explorer',
      type: 'SUV',
      imageUrl: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=2070&auto=format&fit=crop',
      pricePerDay: 75,
      seats: 7,
      transmission: 'Auto',
    },
    {
      id: 3,
      name: 'BMW 4 Series',
      type: 'Convertible',
      imageUrl: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=2070&auto=format&fit=crop',
      pricePerDay: 120,
      seats: 4,
      transmission: 'Auto',
    },
    {
      id: 4,
      name: 'Mercedes-Benz S-Class',
      type: 'Luxury',
      imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop',
      pricePerDay: 250,
      seats: 5,
      transmission: 'Auto',
    },
  ];