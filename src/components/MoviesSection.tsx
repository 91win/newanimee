import { useState, useEffect } from "react";
import { fetchMultipleAnime, getImageUrl, ANIME_MOVIE_IDS, Anime } from "@/lib/tmdb";
import { Link } from "react-router-dom";

export const MoviesSection = () => {
  const [movies, setMovies] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      const movieIds = ANIME_MOVIE_IDS.slice(0, 10);
      const data = await fetchMultipleAnime(movieIds, "movie");
      setMovies(data);
      setLoading(false);
    };
    loadMovies();
  }, []);

  if (loading) return null;

  return (
    <section className="px-8 md:px-16 py-16">
      <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Popular Anime Movies</h2>
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/anime/${movie.id}/movie`}>
            <div className="group relative w-48 aspect-[2/3] flex-shrink-0 overflow-hidden rounded-lg glass-dark cursor-pointer">
              <img
                src={getImageUrl(movie.poster_path, "w500")}
                alt={movie.title}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-sm line-clamp-2">{movie.title}</h3>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
