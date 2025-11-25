import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { fetchAnimeDetails, fetchAnimeEpisodes, getImageUrl, Episode, ANIME_MOVIE_IDS, fetchMultipleAnime, Anime } from "@/lib/tmdb";
import { Search, Play, Image } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { resolveHSlug, fetchHianimeEpisodes, getMegaPlayUrl, HianimeEpisode, resolveEpisodeUrl, resolveMovieUrl, ANIME_API_MAPPING, MOVIE_STREAMS } from "@/lib/streaming";
import { Link } from "react-router-dom";
import { ReportButton } from "@/components/ReportButton";

export default function WatchPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [anime, setAnime] = useState<any>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [currentEpisode, setCurrentEpisode] = useState(1);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [showBackdrop, setShowBackdrop] = useState(true);
  const [isMovie, setIsMovie] = useState(false);
  const [hSlug, setHSlug] = useState<string | null>(null);
  const [hEpisodes, setHEpisodes] = useState<HianimeEpisode[]>([]);
  const [activeLanguage, setActiveLanguage] = useState<"sub" | "dub" | null>(null);
  const [activeServer, setActiveServer] = useState<"server1" | "server2" | "hianime">("server1");
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [recommendedAnimes, setRecommendedAnimes] = useState<Anime[]>([]);
  const [recommendedMovies, setRecommendedMovies] = useState<Anime[]>([]);
  const [episodeSuggestions, setEpisodeSuggestions] = useState<Array<{ tmdbId: number; season: number; ep: Episode; url: string }>>([]);

  useEffect(() => {
    const episodeParam = searchParams.get("episode");
    if (episodeParam) {
      setCurrentEpisode(parseInt(episodeParam));
    }
    const seasonParam = searchParams.get("season");
    if (seasonParam) {
      setSelectedSeason(parseInt(seasonParam));
    }
  }, [searchParams]);

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!id) return;
        const typeParam = searchParams.get("type");
        const movieCheck = typeParam === "movie" || ANIME_MOVIE_IDS.includes(parseInt(id));
        setIsMovie(movieCheck);

        const type = movieCheck ? "movie" : "tv";
        const animeData = await fetchAnimeDetails(parseInt(id), type);
        setAnime(animeData);

        if (!movieCheck) {
          try {
            const idNum = parseInt(id);
            const effectiveSeason = (idNum === 299627 && selectedSeason === 1) ? 3 : selectedSeason;
            const episodesData = await fetchAnimeEpisodes(idNum, effectiveSeason);
            setEpisodes(episodesData.episodes || []);
          } catch {
            setEpisodes([]);
          }
          const idNum2 = parseInt(id);
          const effectiveSeason2 = (idNum2 === 299627 && selectedSeason === 1) ? 3 : selectedSeason;
          const slug = resolveHSlug(id, effectiveSeason2);
          setHSlug(slug || null);
          if (slug) {
            try {
              const heps = await fetchHianimeEpisodes(slug);
              setHEpisodes(heps);
            } catch {
              setHEpisodes([]);
            }
          } else {
            setHEpisodes([]);
          }
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, selectedSeason, searchParams]);

  useEffect(() => {
    const fetchStream = async () => {
      if (!id) { setStreamUrl(null); return; }
      if (isMovie) { setStreamUrl(resolveMovieUrl(parseInt(id))); return; }
      if (activeServer === "hianime") { setStreamUrl(null); return; }
      const idNum = parseInt(id);
      const effectiveSeason = (idNum === 299627 && selectedSeason === 1) ? 3 : selectedSeason;
      const url = await resolveEpisodeUrl(idNum, effectiveSeason, currentEpisode, activeServer);
      setStreamUrl(url);
    };
    fetchStream();
  }, [id, selectedSeason, currentEpisode, activeServer, isMovie]);

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const tvIds = Object.keys(ANIME_API_MAPPING).map(Number).sort(() => Math.random() - 0.5).slice(0, 12);
        const movieIds = Object.keys(MOVIE_STREAMS).map(Number).sort(() => Math.random() - 0.5).slice(0, 12);
        const [tvData, movieData] = await Promise.all([
          fetchMultipleAnime(tvIds, "tv"),
          fetchMultipleAnime(movieIds, "movie"),
        ]);
        setRecommendedAnimes(tvData.filter(Boolean));
        setRecommendedMovies(movieData.filter(Boolean));
      } catch {
        setRecommendedAnimes([]);
        setRecommendedMovies([]);
      }
    };
    loadRecommendations();
  }, []);

  useEffect(() => {
    const loadEpisodeSuggestions = async () => {
      try {
        const tvIds = Object.keys(ANIME_API_MAPPING).map(Number).slice(0, 30);
        const suggestions: Array<{ tmdbId: number; season: number; ep: Episode; url: string }> = [];
        for (const tid of tvIds) {
          if (suggestions.length >= 12) break;
          const season = 1;
          try {
            const seasonData = await fetchAnimeEpisodes(tid, season);
            const eps: Episode[] = (seasonData?.episodes || []) as Episode[];
            if (!eps.length) continue;
            const rnd = eps[Math.floor(Math.random() * eps.length)];
            if (!rnd?.still_path) continue;
            let url: string | null = await resolveEpisodeUrl(tid, season, rnd.episode_number, "server1");
            if (!url) url = await resolveEpisodeUrl(tid, season, rnd.episode_number, "server2");
            if (!url) {
              const slug = resolveHSlug(String(tid), season);
              if (slug) {
                const heps = await fetchHianimeEpisodes(slug);
                const match = heps.find((e) => e.number === rnd.episode_number);
                if (match) url = getMegaPlayUrl(match.hEpNumericId, "sub");
              }
            }
            if (url) {
              suggestions.push({ tmdbId: tid, season, ep: rnd, url });
            }
          } catch {
            continue;
          }
        }
        setEpisodeSuggestions(suggestions);
      } catch {
        setEpisodeSuggestions([]);
      }
    };
    loadEpisodeSuggestions();
  }, []);

  useEffect(() => {
    if (hEpisodes.length > 0 && activeLanguage === null) {
      setActiveLanguage("sub");
    }
  }, [hEpisodes, activeLanguage]);

  // Save to watch history
  useEffect(() => {
    if (!id || !anime) return;
    
    const history = localStorage.getItem("watchHistory");
    const parsedHistory = history ? JSON.parse(history) : [];
    
    const newEntry = {
      animeId: parseInt(id),
      episodeNumber: currentEpisode,
      seasonNumber: selectedSeason,
      timestamp: Date.now(),
      progress: 0,
      isMovie
    };
    
    const updatedHistory = [
      newEntry,
      ...parsedHistory.filter((item: any) => 
        !(item.animeId === parseInt(id) && item.episodeNumber === currentEpisode)
      )
    ].slice(0, 20);
    
    localStorage.setItem("watchHistory", JSON.stringify(updatedHistory));
  }, [id, currentEpisode, anime]);

  const filteredEpisodes = episodes.filter((ep) =>
    ep.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEpisodeClick = (episodeNum: number) => {
    setCurrentEpisode(episodeNum);
    setSearchParams({ season: selectedSeason.toString(), episode: episodeNum.toString() });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const currentEp = episodes.find((ep) => ep.episode_number === currentEpisode) || episodes[0];
  const displayImage = isMovie 
    ? anime?.backdrop_path 
    : (currentEp?.still_path || anime?.backdrop_path);

  return (
    <div className="min-h-screen relative">
      {/* Backdrop with blur */}
      {showBackdrop && anime?.backdrop_path && (
        <div 
          className="fixed inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${getImageUrl(anime.backdrop_path, "original")})`,
            filter: "blur(40px)",
            opacity: 0.3,
            zIndex: 0
          }}
        />
      )}
      
      <div className={`relative z-10 grid ${isMovie ? 'grid-cols-1' : 'lg:grid-cols-[1fr_400px]'} gap-6 p-6`}>
        {/* Toggle Backdrop Button */}
        <Button
          onClick={() => setShowBackdrop(!showBackdrop)}
          size="icon"
          variant="secondary"
          className="fixed top-6 right-6 z-20 glass-dark"
        >
          <Image className="w-5 h-5" />
        </Button>
        {/* Video Section */}
        <div className="space-y-4">
          {/* Video Player */}
          <div className="relative aspect-video bg-muted rounded-xl overflow-hidden glass-dark">
            {(!isMovie && activeServer === "hianime" && hEpisodes.length > 0 && activeLanguage && hEpisodes.find((e) => e.number === currentEpisode)?.hEpNumericId) ? (
              <iframe
                key={`h-${id}-${selectedSeason}-${currentEpisode}-${activeLanguage}`}
                src={getMegaPlayUrl(
                  hEpisodes.find((e) => e.number === currentEpisode)!.hEpNumericId,
                  activeLanguage
                )}
                className="absolute inset-0 w-full h-full"
                frameBorder={0}
                scrolling="no"
                allow="fullscreen; autoplay"
                allowFullScreen
              />
            ) : (streamUrl) ? (
              <iframe
                key={`s-${id}-${selectedSeason}-${currentEpisode}-${activeServer}`}
                src={streamUrl}
                className="absolute inset-0 w-full h-full"
                frameBorder={0}
                scrolling="no"
                allow="fullscreen; autoplay"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={getImageUrl(displayImage, "original")}
                  alt={isMovie ? anime.title || anime.name : currentEp?.name || anime.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                  <Play className="w-20 h-20 text-primary" />
                </div>
              </>
            )}
          </div>

          {/* Streaming Servers */}
          {!isMovie && (
            <div className="flex items-center gap-2">
              <Button
                variant={activeServer === "server1" ? "default" : "secondary"}
                className={`${activeServer === "server1" ? "bg-primary/80 text-primary-foreground ring-1 ring-primary" : "glass-dark hover:bg-accent"}`}
                onClick={() => setActiveServer("server1")}
              >
                Server 1
              </Button>
              <Button
                variant={activeServer === "server2" ? "default" : "secondary"}
                className={`${activeServer === "server2" ? "bg-primary/80 text-primary-foreground ring-1 ring-primary" : "glass-dark hover:bg-accent"}`}
                onClick={() => setActiveServer("server2")}
              >
                Server 2
              </Button>
              {hSlug && hEpisodes.length > 0 && (
                <Button
                  variant={activeServer === "hianime" ? "default" : "secondary"}
                  className={`${activeServer === "hianime" ? "bg-primary/80 text-primary-foreground ring-1 ring-primary" : "glass-dark hover:bg-accent"}`}
                  onClick={() => setActiveServer("hianime")}
                >
                  Hianime
                </Button>
              )}
            </div>
          )}

          {!isMovie && activeServer === "hianime" && hSlug && hEpisodes.length > 0 && (
            <div className="flex items-center gap-2">
              <Button
                variant={activeLanguage === "sub" ? "default" : "secondary"}
                className={`${activeLanguage === "sub" ? "bg-primary/80 text-primary-foreground ring-1 ring-primary" : "glass-dark hover:bg-accent"}`}
                onClick={() => setActiveLanguage("sub")}
              >
                Sub
              </Button>
              <Button
                variant={activeLanguage === "dub" ? "default" : "secondary"}
                className={`${activeLanguage === "dub" ? "bg-primary/80 text-primary-foreground ring-1 ring-primary" : "glass-dark hover:bg-accent"}`}
                onClick={() => setActiveLanguage("dub")}
              >
                Dub
              </Button>
            </div>
          )}

          {/* Episode/Movie Info */}
          <div className="glass-dark rounded-xl p-6">
            <h1 className="text-3xl font-bold mb-2">{anime.title || anime.name}</h1>
            {!isMovie && currentEp && (
              <h2 className="text-xl text-muted-foreground mb-4">
                Episode {currentEp.episode_number}: {currentEp.name}
              </h2>
            )}
            <p className="text-muted-foreground leading-relaxed">
              {isMovie ? anime.overview : (currentEp?.overview || anime.overview)}
            </p>
            <div className="mt-4">
              <ReportButton
                url={typeof window !== "undefined" ? window.location.href : ""}
                title={isMovie ? (anime.title || anime.name) : `${anime.title || anime.name} - ${currentEp?.name || "Episode"}`}
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex items-start gap-6 glass-dark rounded-xl p-6">
            <img
              src={getImageUrl(anime.poster_path, "w500")}
              alt={anime.title || anime.name}
              className="w-32 rounded-lg"
            />
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">About this {isMovie ? 'movie' : 'anime'}</h3>
              <p className="text-sm text-muted-foreground line-clamp-4">{anime.overview}</p>
              <div className="flex items-center gap-4 mt-4 text-sm">
                <span>⭐ {anime.vote_average?.toFixed(1)}</span>
                {(anime.first_air_date || anime.release_date) && (
                  <span>{(anime.first_air_date || anime.release_date).split("-")[0]}</span>
                )}
                {!isMovie && anime.number_of_seasons && <span>{anime.number_of_seasons} Seasons</span>}
                {isMovie && anime.runtime && <span>{anime.runtime} min</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Episode List Sidebar - Only for TV Shows */}
        {!isMovie && (
        <div className="glass-dark rounded-xl p-6 h-fit lg:sticky lg:top-6">
          <h3 className="text-xl font-bold mb-4">Episodes</h3>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search episodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>

          {/* Episodes List */}
          <ScrollArea className="h-[600px]">
            <div className="space-y-2">
              {filteredEpisodes.map((episode) => (
                <button
                  key={episode.id}
                  onClick={() => handleEpisodeClick(episode.episode_number)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg transition-colors text-left ${
                    currentEpisode === episode.episode_number
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }`}
                >
                  <img
                    src={getImageUrl(episode.still_path, "w500")}
                    alt={episode.name}
                    className="w-20 h-12 object-cover rounded flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs opacity-70 mb-1">Episode {episode.episode_number}</div>
                    <div className="font-semibold text-sm line-clamp-2">{episode.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
        )}
      </div>

      <section className="px-6 py-8">
        <h2 className="text-2xl font-bold mb-4">Recommended</h2>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {recommendedAnimes.map((a) => (
            <Link key={`tv-${a.id}`} to={`/anime/${a.id}`}>
              <div className="w-36 aspect-[2/3] rounded-lg overflow-hidden glass-dark cursor-pointer">
                <img src={getImageUrl(a.poster_path, "w500")} alt={a.name || a.title} className="w-full h-full object-cover" />
              </div>
            </Link>
          ))}
          {recommendedMovies.map((m) => (
            <Link key={`movie-${m.id}`} to={`/anime/${m.id}/movie`}>
              <div className="w-36 aspect-[2/3] rounded-lg overflow-hidden glass-dark cursor-pointer">
                <img src={getImageUrl(m.poster_path, "w500")} alt={m.title || m.name} className="w-full h-full object-cover" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-6 pb-12">
        <h2 className="text-2xl font-bold mb-4">Episode Suggestions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {episodeSuggestions.map((item) => (
            <Link key={`${item.tmdbId}-${item.ep.id}`} to={`/watch/${item.tmdbId}?season=${item.season}&episode=${item.ep.episode_number}`}>
              <div className="rounded-lg overflow-hidden glass-dark cursor-pointer">
                <div className="aspect-video">
                  <img src={getImageUrl(item.ep.still_path, "w780")} alt={item.ep.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-3">
                  <div className="text-xs opacity-70">Episode {item.ep.episode_number}</div>
                  <div className="font-semibold text-sm line-clamp-2">{item.ep.name}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
