// src/lib/dummy-data.ts

export interface Destination {
    id: number;
    imageUrl: string;
    location: string;
    country: string;
    distance: string;
    pricePerNight: number;
    rating: number;
  }
  
  export const destinations: Destination[] = [
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop",
      location: "Paris",
      country: "France",
      distance: "4,500 kilometers away",
      pricePerNight: 150,
      rating: 4.8,
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=2070&auto=format&fit=crop",
      location: "Kyoto",
      country: "Japan",
      distance: "7,200 kilometers away",
      pricePerNight: 180,
      rating: 4.9,
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=2072&auto=format&fit=crop",
      location: "Rome",
      country: "Italy",
      distance: "5,100 kilometers away",
      pricePerNight: 130,
      rating: 4.7,
    },
    {
      id: 4,
      imageUrl: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop",
      location: "Bali",
      country: "Indonesia",
      distance: "9,800 kilometers away",
      pricePerNight: 90,
      rating: 4.8,
    },
      {
      id: 5,
      imageUrl: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop",
      location: "Santorini",
      country: "Greece",
      distance: "6,200 kilometers away",
      pricePerNight: 220,
      rating: 4.9,
    },
    {
      id: 6,
      imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop",
      location: "Maldives",
      country: "Maldives",
      distance: "8,500 kilometers away",
      pricePerNight: 350,
      rating: 5.0,
    },
    {
      id: 7,
      imageUrl: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=2070&auto=format&fit=crop",
      location: "Prague",
      country: "Czech Republic",
      distance: "4,900 kilometers away",
      pricePerNight: 110,
      rating: 4.6,
    },
    {
      id: 8,
      imageUrl: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=2072&auto=format&fit=crop",
      location: "Bagan",
      country: "Myanmar",
      distance: "1,200 kilometers away",
      pricePerNight: 75,
      rating: 4.8,
    },
  ];