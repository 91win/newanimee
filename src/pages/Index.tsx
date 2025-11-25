import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SpotlightCarousel } from "@/components/SpotlightCarousel";
import { GenreSection } from "@/components/GenreSection";
import { EpisodesSection } from "@/components/EpisodesSection";
// removed Top10Section
import { MoviesSection } from "@/components/MoviesSection";
import { PopularAnimeSection } from "@/components/PopularAnimeSection";
import { DoraemonCollectionSection } from "@/components/DoraemonCollectionSection";
import { ShinchanCollectionSection } from "@/components/ShinchanCollectionSection";
import { EpisodesStripSection } from "@/components/EpisodesStripSection";
import { AtoZSection } from "@/components/AtoZSection";
import { SearchBar } from "@/components/SearchBar";
import { ContinueWatchingSection } from "@/components/ContinueWatchingSection";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Play } from "lucide-react";
import { Episode, fetchAnimeEpisodes, getImageUrl } from "@/lib/tmdb";
import { ANIME_API_MAPPING, resolveEpisodeUrl } from "@/lib/streaming";

const Index = () => {
  const [suggestions, setSuggestions] = useState<Array<{ tmdbId: number; season: number; ep: Episode }>>([]);

  useEffect(() => {
    const loadSuggestions = async () => {
      try {
        const ids = Object.keys(ANIME_API_MAPPING).map(Number);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        const picks: Array<{ tmdbId: number; season: number; ep: Episode }> = [];
        for (const tid of ids) {
          if (picks.length >= 12) break;
          const season = 1;
          try {
            const seasonData = await fetchAnimeEpisodes(tid, season);
            const eps: Episode[] = (seasonData?.episodes || []) as Episode[];
            const usable = eps.filter((e) => !!e?.still_path);
            if (!usable.length) continue;
            const rnd = usable[Math.floor(Math.random() * usable.length)];
            const url1 = await resolveEpisodeUrl(tid, season, rnd.episode_number, "server1");
            const url2 = url1 ? url1 : await resolveEpisodeUrl(tid, season, rnd.episode_number, "server2");
            if (url1 || url2) picks.push({ tmdbId: tid, season, ep: rnd });
          } catch {
            continue;
          }
        }
        setSuggestions(picks);
      } catch {
        setSuggestions([]);
      }
    };
    loadSuggestions();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Spotlight Hero */}
      <SpotlightCarousel />

      {/* Search Bar */}
      <SearchBar />

      {/* Continue Watching */}
      <ContinueWatchingSection />

      {/* Genre Selection */}
      <GenreSection />

      {/* Recent Episodes */}
      <EpisodesSection />

      {/* Suggested Episodes */}
      {suggestions.length > 0 && (
        <section className="group px-8 md:px-16 py-12">
          <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Suggested Episodes</h2>
          <Carousel className="w-full" opts={{ align: "start", loop: false }}>
            <CarouselContent>
              {suggestions.map(({ tmdbId, season, ep }) => (
                <CarouselItem key={`${tmdbId}-${ep.id}`} className="basis-auto">
                  <Link
                    to={`/watch/${tmdbId}?season=${season}&episode=${ep.episode_number}`}
                    className="group block"
                  >
                    <div className="relative w-[450px] aspect-video overflow-hidden rounded-lg glass-dark">
                      <img
                        src={getImageUrl(ep.still_path, "w780")}
                        alt={ep.name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                          <Play className="w-6 h-6 fill-primary-foreground text-primary-foreground" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="font-bold text-sm line-clamp-1 mb-1">Episode {ep.episode_number}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">{ep.name}</p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="glass-dark invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">{"‹"}</CarouselPrevious>
            <CarouselNext className="glass-dark invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">{"›"}</CarouselNext>
          </Carousel>
        </section>
      )}

      {/* Doraemon Movies Collection */}
      <DoraemonCollectionSection />

      {/* Shinchan Movies Collection */}
      <ShinchanCollectionSection />

      {/* Doraemon Specials - Season 3 descending */}
      <EpisodesStripSection tmdbId={299627} season={3} title="Doraemon Specials" order="desc" />

      {/* Shinchan Horror - ascending */}
      <EpisodesStripSection tmdbId={298321} season={1} title="Shinchan Horror Specials" order="asc" />

      {/* Movies */}
      <MoviesSection />

      {/* Popular Anime */}
      <PopularAnimeSection />

      {/* A-Z Section */}
      <AtoZSection />

      {/* Footer */}
      <footer className="px-8 md:px-16 py-12 text-center text-muted-foreground">
        <p className="text-sm">© 2025 rankAnime. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
