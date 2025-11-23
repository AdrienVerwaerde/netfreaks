import NavBar from "./components/Header/NavBar";
import HeroSection from "./components/HeroSection/HeroSection";
import { getTrendingMovies, getPosterUrl, getFeaturedMovies } from "./lib/tmdb";
import Image from "next/image";

export default async function Home() {
  const trendingMovies = await getTrendingMovies();

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between bg-white dark:bg-black">
      <NavBar />
      {/* Hero Section*/}
      <section className="mb-12 w-full">
        <div className="w-full">
          <HeroSection movies={await getFeaturedMovies()} />
        </div>
      </section>

      {/* Trending Section*/}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Trending</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {trendingMovies.results.slice(0, 6).map((movie) => (
            <div key={movie.id} className="group cursor-pointer">
              <div className="relative aspect-[2/3] overflow-hidden rounded-md">
                <Image
                  src={getPosterUrl(movie.poster_path)}
                  alt={movie.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <h3 className="mt-2 text-sm truncate">{movie.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
