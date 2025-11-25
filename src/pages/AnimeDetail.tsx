import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Play, Star, Calendar, TrendingUp } from "lucide-react";
import { fetchAnimeDetails, fetchAnimeEpisodes, getImageUrl, Episode } from "@/lib/tmdb";
import { Button } from "@/components/ui/button";

export default function AnimeDetail() {
  const { id, type = "tv" } = useParams();
  const [anime, setAnime] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [episodes, setEpisodes] = useState<Episode[]>([]);

  useEffect(() => {
    const loadAnime = async () => {
      if (!id) return;
      const data = await fetchAnimeDetails(parseInt(id), type as "tv" | "movie");
      setAnime(data);
      setLoading(false);
    };
    loadAnime();
  }, [id, type]);

  useEffect(() => {
    const loadEpisodes = async () => {
      if (!id || type === "movie") return;
      const episodesData = await fetchAnimeEpisodes(parseInt(id), selectedSeason);
      setEpisodes(episodesData.episodes || []);
    };
    loadEpisodes();
  }, [id, selectedSeason, type]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!anime) {
    return <div className="min-h-screen flex items-center justify-center">Anime not found</div>;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${getImageUrl(anime.backdrop_path, "original")})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 h-full flex items-end pb-12 px-8 md:px-16">
          <div className="flex gap-8 items-end max-w-7xl">
            {/* Poster */}
            <img
              src={getImageUrl(anime.poster_path, "w500")}
              alt={anime.name || anime.title}
              className="w-64 rounded-xl shadow-2xl hidden md:block"
            />

            {/* Info */}
            <div className="flex-1 space-y-4">
              <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">
                {anime.name || anime.title}
              </h1>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  <span className="font-bold">{anime.vote_average?.toFixed(1)}</span>
                </div>
                {anime.first_air_date && (
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{anime.first_air_date.split("-")[0]}</span>
                  </div>
                )}
                {anime.number_of_seasons && (
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>{anime.number_of_seasons} Seasons</span>
                  </div>
                )}
              </div>

              <Link to={`/watch/${id}${type === "movie" ? "?type=movie" : ""}` }>
                <Button size="lg" className="gap-2 text-lg px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                  <Play className="w-5 h-5" fill="currentColor" />
                  Watch Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="px-8 md:px-16 py-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-3">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{anime.overview}</p>
            </div>

            {anime.genres && (
              <div>
                <h2 className="text-2xl font-bold mb-3">Genres</h2>
                <div className="flex flex-wrap gap-2">
                  {anime.genres.map((genre: any) => (
                    <span
                      key={genre.id}
                      className="px-4 py-2 glass-dark rounded-full text-sm font-medium"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {anime.created_by && anime.created_by.length > 0 && (
              <div className="glass-dark p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-3">Creator</h3>
                <p className="text-muted-foreground">{anime.created_by[0].name}</p>
              </div>
            )}

            {anime.production_companies && anime.production_companies.length > 0 && (
              <div className="glass-dark p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-3">Studio</h3>
                <p className="text-muted-foreground">{anime.production_companies[0].name}</p>
              </div>
            )}
          </div>
        </div>

        {/* Season Selection & Episodes */}
        {type === "tv" && anime.number_of_seasons > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Episodes</h2>
            
            {/* Season Selector */}
            {anime.number_of_seasons > 1 && (
              <div className="flex gap-2 mb-6 flex-wrap">
                {Array.from({ length: anime.number_of_seasons }, (_, i) => i + 1).map((season) => (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                      selectedSeason === season
                        ? "bg-primary text-primary-foreground"
                        : "glass-dark hover:bg-accent"
                    }`}
                  >
                    Season {season}
                  </button>
                ))}
              </div>
            )}

            {/* Episodes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {episodes.map((episode) => (
                <Link
                  key={episode.id}
                  to={`/watch/${id}?season=${selectedSeason}&episode=${episode.episode_number}`}
                  className="glass-dark rounded-xl overflow-hidden hover:scale-105 transition-transform"
                >
                  <div className="relative aspect-video">
                    <img
                      src={getImageUrl(episode.still_path, "w500")}
                      alt={episode.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="text-xs text-muted-foreground mb-1">
                        Episode {episode.episode_number}
                      </div>
                      <h3 className="font-bold line-clamp-2">{episode.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
