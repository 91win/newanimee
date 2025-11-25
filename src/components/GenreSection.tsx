import { Link } from "react-router-dom";
import { ANIME_GENRES, getImageUrl } from "@/lib/tmdb";
import { useState, useEffect } from "react";
import { fetchAnimeDetails } from "@/lib/tmdb";

interface GenreBoxProps {
  genre: typeof ANIME_GENRES[0];
  posterPath: string;
}

const GenreBox = ({ genre, posterPath }: GenreBoxProps) => {
  return (
    <Link to={`/genre/${genre.id}`}>
      <div className="group relative h-48 w-full overflow-hidden rounded-xl glass-dark transition-transform hover:scale-105 cursor-pointer">
        {/* Tilted Background Image */}
        <div
          className="absolute inset-0 scale-110 transition-transform duration-500 group-hover:scale-125"
          style={{
            backgroundImage: `url(${posterPath})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "rotate(-8deg)",
            filter: "grayscale(50%)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-transparent" />
        </div>

        {/* Genre Name */}
        <div className="relative z-10 h-full flex items-end p-6">
          <h3 className="text-2xl font-bold uppercase tracking-tight group-hover:text-primary transition-colors">
            {genre.name}
          </h3>
        </div>

        {/* Hover Border Effect */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-xl transition-colors" />
      </div>
    </Link>
  );
};

export const GenreSection = () => {
  const [genrePosters, setGenrePosters] = useState<Record<number, string>>({});

  useEffect(() => {
    const loadGenrePosters = async () => {
      const posters: Record<number, string> = {};
      for (const genre of ANIME_GENRES) {
        const representativeId = genre.id === 10751 ? 120089 : genre.tmdbId;
        const anime = await fetchAnimeDetails(representativeId);
        posters[genre.id] = getImageUrl(anime.poster_path, "w500");
      }
      setGenrePosters(posters);
    };
    loadGenrePosters();
  }, []);

  return (
    <section className="px-8 md:px-16 py-16">
      <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Browse by Genre</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {ANIME_GENRES.map((genre) => (
          <GenreBox
            key={genre.id}
            genre={genre}
            posterPath={genrePosters[genre.id] || "/placeholder.svg"}
          />
        ))}
      </div>
    </section>
  );
};
