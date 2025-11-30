import React from "react";
import MovieCards from "../Cards/MovieCards";
import Button from "../Buttons/Button";
import Link from "next/link";
import { getPopularMovies } from "@/app/lib/tmdb";

export default async function PopularMovies() {
  const popularMovies = await getPopularMovies();
  return (
    <section className="mb-12 w-full px-6 md:px-12">
      <h2 className="text-3xl font-bold mb-4">Popular Movies</h2>
      <div className="flex grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {popularMovies.results.slice(0, 6).map((movie) => (
          <MovieCards movie={movie} key={movie.id} />
        ))}
      </div>
      <div className="w-full flex items-center justify-center mt-6">
        <Link href="/movies/popular" scroll={true}>
          <Button className="w-[90vw] md:w-full">SEE MORE</Button>
        </Link>
      </div>
    </section>
  );
}
