import { useState, useEffect } from "react";
import { fetchAnimeEpisodes, getImageUrl, POPULAR_ANIME_IDS, Episode } from "@/lib/tmdb";
import { Play } from "lucide-react";
import { Link } from "react-router-dom";

export const EpisodesSection = () => {
  const [episodes, setEpisodes] = useState<{ animeId: number; episodes: Episode[] }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEpisodes = async () => {
      const randomAnimeIds = POPULAR_ANIME_IDS.slice(0, 3);
      const episodesData = await Promise.all(
        randomAnimeIds.map(async (id) => {
          const data = await fetchAnimeEpisodes(id, 1);
          return {
            animeId: id,
            episodes: (data.episodes || []).slice(0, 8),
          };
        })
      );
      setEpisodes(episodesData.filter((item) => item.episodes.length > 0));
      setLoading(false);
    };
    loadEpisodes();
  }, []);

  if (loading) return null;

  return (
    <section className="px-8 md:px-16 py-16">
      <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Recent Episodes</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {episodes.flatMap((anime) =>
          anime.episodes.map((episode) => (
            <Link
              key={`${anime.animeId}-${episode.id}`}
              to={`/watch/${anime.animeId}?episode=${episode.episode_number}`}
            >
              <div className="group relative aspect-video overflow-hidden rounded-lg glass-dark cursor-pointer">
                <img
                  src={getImageUrl(episode.still_path, "w500")}
                  alt={episode.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
                    <Play className="w-8 h-8 mb-2" fill="currentColor" />
                    <p className="text-xs font-semibold truncate w-full">{episode.name}</p>
                    <p className="text-xs text-muted-foreground">EP {episode.episode_number}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
};
