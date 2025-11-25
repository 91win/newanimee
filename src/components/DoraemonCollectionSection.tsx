import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { fetchMultipleAnime, getImageUrl, Anime } from "@/lib/tmdb";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const DoraemonCollectionSection = () => {
  const [movies, setMovies] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  const DORAEMON_MOVIE_IDS = [
    64789, 162103, 184004, 147576, 161699, 161704, 88625, 72565, 136241, 142527,
    161707, 188403, 134162, 161822, 161715, 162069, 106164, 163394, 105444, 162072,
    31352, 162092, 162095, 98613, 192904, 70841, 52795, 136686, 95935, 86184,
    137227, 160642, 218726, 285812, 350650, 384345, 462677, 495925, 575222, 682153,
    782054, 1030587, 1148677, 1372489
  ];

  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMultipleAnime(DORAEMON_MOVIE_IDS, "movie");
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
        Doraemon Movies Collection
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