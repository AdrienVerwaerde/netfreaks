import { notFound } from "next/navigation";
import { getMovieDetails, getMovieCredits } from "@/app/lib/tmdb";
import MovieDetailsCard from "@/app/components/Cards/MovieDetailsCard";
import ScrollToTopOnMount from "../../../components/ScrollManager/ScrollToTop";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function page({ params }: PageProps) {
  const { id } = await params;
  const movieId = parseInt(id);

  if (isNaN(movieId)) {
    notFound();
  }

  // Fetch movie data
  const [movie, credits] = await Promise.all([
    getMovieDetails(movieId),
    getMovieCredits(movieId),
  ]);

  return (
    <>
      <ScrollToTopOnMount />
      <MovieDetailsCard movie={movie} credits={credits} />{" "}
    </>
  );
}
