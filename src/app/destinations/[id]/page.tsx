// src/app/destinations/[id]/page.tsx
import { destinations } from '@/lib/dummy-data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import BookingCard from '@/components/ui/BookingCard';

export default function DestinationDetailPage({ params }: { params: { id: string } }) {
  // Find the destination from dummy data using the id from the URL
  const destination = destinations.find(d => d.id.toString() === params.id);

  // If no destination is found, show the 404 page
  if (!destination) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <section className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{destination.location}, {destination.country}</h1>
        <p className="text-gray-600">{destination.distance}</p>
      </section>

      {/* Image Gallery */}
      <section className="relative h-[500px] w-full overflow-hidden rounded-2xl mb-12">
         <Image
            src={destination.imageUrl}
            alt={`Image of ${destination.location}`}
            layout="fill"
            objectFit="cover"
            priority // Load this image first
         />
      </section>

      {/* Main Content Section (2-column layout) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Column - Details */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4">About this place</h2>
          <p className="text-gray-700 leading-relaxed">
            Welcome to the beautiful city of {destination.location}! This stunning location in {destination.country} offers an unforgettable experience. 
            With a high rating of {destination.rating}, you are guaranteed a quality stay. Enjoy the local culture, breathtaking views, and create memories that will last a lifetime. 
            More details about amenities and specific features will be added here soon.
          </p>
          {/* More sections like 'What this place offers' can be added here */}
        </div>

        {/* Right Column - Booking Card */}
        <div className="md:col-span-1">
          <BookingCard pricePerNight={destination.pricePerNight} rating={destination.rating} />
        </div>
      </section>
    </main>
  );
}