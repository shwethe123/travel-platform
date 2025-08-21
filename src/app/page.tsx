// src/app/page.tsx
import { TextGenerateEffect } from "@/components/react-bits/TextGenerateEffect";
import CategoryFilter from "@/components/ui/CategoryFilter";
import DestinationCard from "@/components/ui/DestinationCard";
import { destinations } from "@/lib/dummy-data";
import { Vortex } from "@/components/react-bits/Vortex"; // Import Vortex

export default function Home() {
  const headline = "Your Next Adventure Awaits. Discover, Book, and Experience the World.";

  return (
    <main> {/* Remove container and padding from here */}
      {/* Hero Section with Vortex Background */}
      <Vortex
        backgroundColor="transparent"
        rangeY={800}
        particleCount={500}
        baseHue={10}
        className="flex items-center justify-center px-4 py-20 md:py-32"
      >
        <section className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            <TextGenerateEffect words={headline} />
          </h1>
        </section>
      </Vortex>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <section className="mb-12">
          <CategoryFilter />
        </section>
        
        {/* Destinations Grid */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}