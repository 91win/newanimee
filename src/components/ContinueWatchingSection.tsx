import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getImageUrl, fetchAnimeDetails, fetchAnimeEpisodes, Anime, Episode, ANIME_MOVIE_IDS } from "@/lib/tmdb";
import { Play } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

interface WatchHistory {
  animeId: number;
  episodeNumber: number;
  seasonNumber: number;
  timestamp: number;
  progress?: number;
  anime?: Anime;
  episode?: Episode;
  isMovie?: boolean;
}

export const ContinueWatchingSection = () => {
  const [watchHistory, setWatchHistory] = useState<WatchHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWatchHistory = async () => {
      const history = localStorage.getItem("watchHistory");
      if (!history) {
        setLoading(false);
        return;
      }

      const parsedHistory: WatchHistory[] = JSON.parse(history);
      const sortedHistory = parsedHistory
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 10);

      const historyWithDetails = await Promise.all(
        sortedHistory.map(async (item) => {
          const isMovie = item.isMovie === true;
          let anime: Anime | any;
          let episode: Episode | undefined = undefined;

          if (isMovie) {
            anime = await fetchAnimeDetails(item.animeId, "movie");
          } else {
            anime = await fetchAnimeDetails(item.animeId, "tv");
            const episodesData = await fetchAnimeEpisodes(item.animeId, item.seasonNumber);
            episode = episodesData.episodes?.find((ep: Episode) => ep.episode_number === item.episodeNumber);
          }

          return { ...item, anime, episode, isMovie };
        })
      );

      setWatchHistory(historyWithDetails);
      setLoading(false);
    };

    loadWatchHistory();
  }, []);

  if (loading || watchHistory.length === 0) return null;

  return (
    <section className="px-8 md:px-16 py-12">
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6">
        Continue Watching
      </h2>
      <Carousel className="w-full" opts={{ align: "start", loop: false }}>
        <CarouselContent>
          {watchHistory.map((item) => {
            if (!item.anime) return null;
            
            const displayImage = item.isMovie 
              ? item.anime.backdrop_path 
              : (item.episode?.still_path || item.anime.backdrop_path);
            
            const aspectClass = "aspect-video";
            
            return (
              <CarouselItem key={`${item.animeId}-${item.seasonNumber}-${item.episodeNumber}`} className="basis-auto">
                <Link
                  to={`/watch/${item.animeId}${item.isMovie ? '?type=movie' : `?season=${item.seasonNumber}&episode=${item.episodeNumber}`}`}
                  className="group block"
                >
                  <div className={`relative w-[450px] ${aspectClass} overflow-hidden rounded-lg`}>
                    <img
                      src={getImageUrl(displayImage, "w780")}
                      alt={item.anime.title || item.anime.name}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                    
                    {/* Play Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-6 h-6 fill-primary-foreground text-primary-foreground" />
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {item.progress && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
                        <div 
                          className="h-full bg-primary transition-all"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    )}

                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-bold text-sm line-clamp-1 mb-1">
                        {item.anime.title || item.anime.name}
                      </h3>
                      {!item.isMovie && (
                        <p className="text-xs text-muted-foreground">
                          S{item.seasonNumber} E{item.episodeNumber}
                        </p>
                      )}
                      {item.isMovie && (
                        <p className="text-xs text-muted-foreground">Movie</p>
                      )}
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden" />
        <CarouselNext className="hidden" />
      </Carousel>
    </section>
  );
};
