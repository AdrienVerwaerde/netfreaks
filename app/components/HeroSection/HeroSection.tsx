"use client";

import Image from "next/image";
import { MovieDetails } from "../../types/tmdb";
import { getBackdropUrl } from "../../lib/tmdb";
import { useRouter } from "next/navigation";
import Button from "../Buttons/Button";

interface HeroProps {
  movie: MovieDetails;
}

export default function HeroSection({ movie }: HeroProps) {
  const router = useRouter();

  return (
    <section className="relative h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0 w-full">
        <Image
          src={getBackdropUrl(movie.backdrop_path, "original")}
          alt={movie.title}
          fill
          priority
          className="object-cover"
          quality={100}
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex">
        <div className="container px-12">
          <div className="max-w-2xl space-y-4 md:space-y-6">
            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-shadow-lg mt-8">
              Best movies. <br></br>Better platform.
            </h1>
            <h3 className="text-xl font-bold text-shadow-md mt-8">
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
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
