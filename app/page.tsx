import Link from "next/link";
import Button from "./components/Buttons/Button";
import MovieCards from "./components/Cards/MovieCards";
import HeroSection from "./components/HeroSection/HeroSection";
import { getFeaturedMovies, getTrendingMovies } from "./lib/tmdb";

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between bg-white dark:bg-black">
      {/* Hero Section*/}
      <section className="mb-12 w-full">
        <div className="w-full">
          <HeroSection movies={await getFeaturedMovies()} />
        </div>
      </section>

      {/* Trending Section*/}
      <section className="mb-12 w-full px-6 md:px-12">
        <h2 className="text-3xl font-bold mb-4">Trending Movies</h2>
        <div className="flex grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trendingMovies.results.slice(0, 6).map((movie) => (
            <MovieCards movie={movie} key={movie.id} />
          ))}
        </div>
        <div className="w-full flex items-center justify-center mt-6">
          <Link href="/movies/trending">
            <Button>SEE ALL MOVIES</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
