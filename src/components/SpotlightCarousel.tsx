import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Info, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { fetchMultipleAnime, getImageUrl, POPULAR_ANIME_IDS, Anime } from "@/lib/tmdb";
import { Button } from "./ui/button";

export const SpotlightCarousel = () => {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const CUSTOM_COVERS: Record<number, string> = {
    955666: "https://occ-0-8407-2218.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABWFiBzioD6HbRv5nf2HM-54WgtiHL4wqDtG7RAHTLzhxtMF1zqWhHfFqJrpSfS1OddJpZqa1OO4QyP2gfZv4JhtJt7ePYDb6yJu_.jpg?r=262",
  };

  useEffect(() => {
    const loadSpotlight = async () => {
      const movieIds = [782054, 1148677, 955666, 163772];
      const data = await fetchMultipleAnime(movieIds, "movie");
      setAnimeList(data);
      setCurrentIndex(0);
      setLoading(false);
    };
    loadSpotlight();
  }, []);

  useEffect(() => {
    if (animeList.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % animeList.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [animeList.length]);

  if (loading || animeList.length === 0) {
    return (
      <div className="relative h-[85vh] w-full bg-gradient-to-b from-muted to-background animate-pulse" />
    );
  }

  const currentAnime = animeList[currentIndex] || animeList[0];
  const title = currentAnime.title || currentAnime.name;
  const titleClass = title.length > 24 ? "text-4xl md:text-6xl" : "text-5xl md:text-7xl";
  const backdrop = CUSTOM_COVERS[currentAnime.id] || getImageUrl(currentAnime.backdrop_path, "original");

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `url(${backdrop})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-end pb-20 px-8 md:px-16">
        <div className="max-w-2xl space-y-6">
          <h1 className={`${titleClass} font-black uppercase tracking-tighter line-clamp-2`}>
            {title}
          </h1>
          <p className="text-lg text-muted-foreground line-clamp-3">
            {currentAnime.overview}
          </p>
          <div className="flex items-center gap-4">
            <Link to={`/watch/${currentAnime.id}`}>
              <Button size="lg" className="gap-2 text-lg px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                <Play className="w-5 h-5" fill="currentColor" />
                Watch Now
              </Button>
            </Link>
            <Link to={`/anime/${currentAnime.id}/movie`}>
              <Button size="lg" variant="secondary" className="gap-2 text-lg px-8 glass-dark">
                <Info className="w-5 h-5" />
                More Info
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Left Menu */}
      <div className="absolute top-8 left-8 z-20">
        <Sheet>
          <SheetTrigger asChild>
            <button className="w-10 h-10 rounded-full glass-dark flex items-center justify-center">
              <Menu className="w-5 h-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-background">
            <div className="p-4 space-y-2">
              <Link to="/">
                <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                  <span>Home</span>
                </div>
              </Link>
              <Link to="/browse/movies">
                <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                  <span>Movies</span>
                </div>
              </Link>
              <Link to="/browse/tv">
                <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                  <span>TV Shows</span>
                </div>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-2">
        <Button
          size="icon"
          variant="secondary"
          className="glass-dark"
          onClick={() => setCurrentIndex((prev) => (prev - 1 + animeList.length) % animeList.length)}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          className="glass-dark"
          onClick={() => setCurrentIndex((prev) => (prev + 1) % animeList.length)}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {animeList.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1 transition-all ${
              idx === currentIndex ? "w-12 bg-primary" : "w-6 bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
