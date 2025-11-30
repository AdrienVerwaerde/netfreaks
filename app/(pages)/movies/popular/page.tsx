import MovieCards from "@/app/components/Cards/MovieCards";
import { getPopularMovies } from "@/app/lib/tmdb";
import ScrollToTopOnMount from "../../../components/ScrollManager/ScrollToTop";
import Pagination from "@/app/components/Pagination/Pagination";

interface PageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function page({ searchParams }: PageProps) {
  await delay(1000);

  const params = await searchParams;
  const currentPage = parseInt(params.page || "1");
  const data = await getPopularMovies({ page: currentPage });
  const movies = data.results;

  return (
    <main className="pt-6 bg-background dark:bg-foreground">
      <ScrollToTopOnMount />
      <section className="mb-14 w-full px-6 md:px-12">
        <h2 className="text-3xl font-bold mb-4">Popular Movies</h2>
        {movies.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
              {movies.map((movie) => (
                <MovieCards movie={movie} key={movie.id} />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={Math.min(data.total_pages, 500)} // TMDB limits to 500 pages
            />
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No movies found.</p>
          </div>
        )}
      </section>
    </main>
  );
}
