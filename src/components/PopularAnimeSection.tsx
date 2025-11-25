import { useEffect, useState } from "react";
import { fetchMultipleAnime, getImageUrl, POPULAR_ANIME_IDS, Anime } from "@/lib/tmdb";
import { Link } from "react-router-dom";

export const PopularAnimeSection = () => {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const tvIds = POPULAR_ANIME_IDS.slice(0, 12);
      const data = await fetchMultipleAnime(tvIds, "tv");
      setAnimes(data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return null;

  return (
    <section className="px-8 md:px-16 py-16">
      <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Popular Anime</h2>
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
        {animes.map((anime) => (
          <Link key={anime.id} to={`/anime/${anime.id}`}>
            <div className="group relative w-48 aspect-[2/3] flex-shrink-0 overflow-hidden rounded-lg glass-dark cursor-pointer">
              <img
                src={getImageUrl(anime.poster_path, "w500")}
                alt={anime.name || anime.title}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-sm line-clamp-2">{anime.name || anime.title}</h3>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};