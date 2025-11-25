import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { fetchMultipleAnime, getImageUrl, Anime } from "@/lib/tmdb";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SHINCHAN_MOVIE_IDS = [
  128868,
  109526,
  104154,
  128871,
  89458,
  128875,
  128878,
  117087,
  37280,
  117084,
  103124,
  160446,
  128881,
  128883,
  128884,
  128867,
  128887,
  117352,
  163754,
  163772,
  163786,
  305143,
  371236,
  424656,
  453575,
  507562,
  596302,
  731249,
  795564,
  955666,
  1059572,
  1221404,
  1404404,
];

export const ShinchanCollectionSection = () => {
  const [movies, setMovies] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMultipleAnime(SHINCHAN_MOVIE_IDS, "movie");
      setMovies(data);
      setLoading(false);
    };
    loadMovies();
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);

  if (loading || movies.length === 0) return null;

  const scrollByAmount = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = 620;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="group relative px-8 md:px-16 py-16">
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6">
        Shinchan Movies Collection
      </h2>
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/anime/${movie.id}/movie`}>
            <div className="group relative w-48 aspect-[2/3] flex-shrink-0 overflow-hidden rounded-lg glass-dark cursor-pointer">
              <img
                src={getImageUrl(movie.poster_path, "w500")}
                alt={movie.title || movie.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-sm line-clamp-2">{movie.title || movie.name}</h3>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <Button
        size="icon"
        variant="secondary"
        className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity glass-dark"
        onClick={() => scrollByAmount("left")}
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        size="icon"
        variant="secondary"
        className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity glass-dark"
        onClick={() => scrollByAmount("right")}
      >
        <ChevronRight className="w-5 h-5" />
      </Button>
    </section>
  );
};