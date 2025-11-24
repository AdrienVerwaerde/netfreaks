import { getPosterUrl } from "@/app/lib/tmdb";
import { Movie } from "@/app/types/tmdb";
import Image from "next/image";
import Link from "next/link";

export default function MovieCards({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movie/${movie.id}`}>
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
    </Link>
  );
}
