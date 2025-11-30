import HeroSection from "./components/Heros/HeroSection";
import InfoCards from "./components/Cards/InfoCards";
import PopularMovies from "./components/Sections/PopularMovies";
import FinalCTA from "./components/Heros/FinalCTA";
import { getFeaturedMovies } from "./lib/tmdb";

export default async function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between  bg-background dark:bg-foreground">
      {/* Hero Section*/}
      <HeroSection movies={await getFeaturedMovies()} />

      {/* Info Cards */}
      <InfoCards />

      {/* Searchbar
      <section className="mb-12 w-full px-6 md:px-12">
        <SearchBar />
      </section> */}

      {/* Popular Section*/}
      <PopularMovies />

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}
