"use client";

import Image from "next/image";
import { MovieDetails } from "../../types/tmdb";
import { getBackdropUrl } from "../../lib/tmdb";
import { useRouter } from "next/navigation";
import Button from "../Buttons/Button";

interface HeroProps {
  movies: MovieDetails[];
}

export default function HeroSection({ movies }: HeroProps) {
  const router = useRouter();

  return (
    <section className="relative h-[90vh] w-full mb-12 bg-foreground">
      <div className="absolute inset-0 opacity-50 w-full">
        {/* Mobile: 3 posters in grid */}
        <div className="block md:hidden relative h-full">
          <div className="grid grid-cols-3 h-full">
            {movies.slice(1, 4).map((movie) => (
              <div key={movie.id} className="relative h-full">
                <Image
                  src={getBackdropUrl(movie.backdrop_path)}
                  alt={movie.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: 5 posters in grid */}
        <div className="hidden md:grid grid-cols-5 h-full">
          {movies.map((movie) => (
            <div key={movie.id} className="relative h-full">
              <Image
                src={getBackdropUrl(movie.backdrop_path)}
                alt={movie.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center md:items-start">
        <div className="container px-6 md:px-12">
          <div className="max-w-2xl space-y-4 md:space-y-6">
            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-shadow-lg mt-8 text-background">
              Best movies. <br></br>Better platform.
            </h1>
            <h3 className="text-xl font-bold text-shadow-md mt-8 text-background">
              We love movies as much as you do, <br></br>so we made a place for
              them.
            </h3>
            <Button className="primary" onClick={() => router.push(`/movies`)}>
              BROWSE COLLECTION
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent dark:from-foreground to-transparent" />
    </section>
  );
}
