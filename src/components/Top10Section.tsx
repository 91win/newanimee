import { useState, useEffect } from "react";
import { fetchMultipleAnime, getImageUrl, Anime } from "@/lib/tmdb";
import { Link } from "react-router-dom";

export const Top10Section = () => {
  const [topAnime, setTopAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const RANKED_MOVIE_IDS = [
    37280,
    682153,
    137227,
    52795,
    305143,
    218726,
    128871,
    89458,
    117087,
    106164,
  ];

  useEffect(() => {
    const loadTop10 = async () => {
      const data = await fetchMultipleAnime(RANKED_MOVIE_IDS, "movie");
      setTopAnime(data);
      setLoading(false);
    };
    loadTop10();
  }, []);

  if (loading) return null;

  return (
    <section className="px-8 md:px-16 py-16">
      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">
        Top 10
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {topAnime.map((anime, index) => (
          <Link key={anime.id} to={`/anime/${anime.id}/movie`}>
            <div className="group relative aspect-[2/3] overflow-hidden rounded-lg cursor-pointer">
              {/* Poster Image */}
              <img
                src={getImageUrl(anime.poster_path, "w500")}
                alt={anime.title || anime.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />

              {/* Rank Number */}
              <div className="absolute -bottom-4 -left-4 z-10 pointer-events-none">
                <div
                  className="text-[12rem] font-black leading-none"
                  style={{
                    WebkitTextStroke: "3px hsl(var(--primary))",
                    WebkitTextFillColor: "transparent",
                    opacity: 0.6,
                  }}
                >
                  {index + 1}
                </div>
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-lg line-clamp-2">{anime.title || anime.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted-foreground">
                      ⭐ {anime.vote_average.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
