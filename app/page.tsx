import Link from "next/link";
import Button from "./components/Buttons/Button";
import MovieCards from "./components/Cards/MovieCards";
import HeroSection from "./components/HeroSection/HeroSection";
import { getFeaturedMovies, getPopularMovies } from "./lib/tmdb";
import InfoCards from "./components/Cards/InfoCards";
import { ArrowDown } from "lucide-react";
import SearchBar from "./components/SearchBar/SearchBar";

export default async function Home() {
  const popularMovies = await getPopularMovies();
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between bg-white dark:bg-black">
      {/* Hero Section*/}
      <section className="mb-12 w-full">
        <div className="w-full">
          <HeroSection movies={await getFeaturedMovies()} />
        </div>
      </section>

      {/* Info Cards */}
      <section className="mb-12 w-full px-6 md:px-12">
        <InfoCards />
      </section>

      {/* Searchbar */}
      <section className="mb-12 w-full px-6 md:px-12">
        <SearchBar />
      </section>

      {/* Popular Section*/}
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

      {/* Final CTA */}
      <section className="mb-12 w-full px-6 md:px-12">
        <div className="w-full flex items-center justify-center border-t border-cyan-900 flex flex-col">
          <h2 className="text-xl font-[ScienceGothic] font-bold mt-8 text-center">
            WANT IT ALL?
          </h2>
          <p className="text-center">Discover everything we have in store</p>
          <span className="mb-2">
            <ArrowDown />
          </span>
          <Link href="/movies">
            <Button className="w-[90vw] md:w-full">SEE ALL MOVIES</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
