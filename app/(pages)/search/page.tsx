import { notFound } from "next/navigation";
import { searchMovies } from "@/app/lib/tmdb";
import MovieCards from "@/app/components/Cards/MovieCards";
import Pagination from "@/app/components/Pagination/Pagination";
import { Movie } from "@/app/types/tmdb";

interface PageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function SearchPage({ searchParams }: PageProps) {
  await delay(1000);
  const params = await searchParams;
  const { q, page } = params;

  if (!q || q.trim().length < 3) {
    notFound();
  }

  const currentPage = parseInt(page || "1");
  const data = await searchMovies(q, currentPage);
  const movies: Movie[] = data.results;

  return (
    <main className="pt-6 bg-background dark:bg-foreground h-[90vh]">
      <section className="mb-8 w-full px-6 md:px-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Search Results
          </h1>

          <p className="text-cyan-500 mb-4">
            Found {data.total_results} results for &quot;{q}&quot;
          </p>
        </div>
        {movies.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
              {movies.map((movie: Movie) => (
                <MovieCards key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={Math.min(data.total_pages, 500)} // TMDB limits to 500 pages
            />
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">
              No movies found for &quot;{q}&quot;
            </p>
            <p className="text-gray-500 mt-2">Try a different search term</p>
          </div>
        )}
      </section>
    </main>
  );
}
