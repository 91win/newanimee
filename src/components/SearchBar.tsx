import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { searchAnime, searchMovies, getImageUrl, Anime } from "@/lib/tmdb";
import { Link } from "react-router-dom";
import { Input } from "./ui/input";
import { ANIME_API_MAPPING, MOVIE_STREAMS, HIANIME_SEASON_MAP } from "@/lib/streaming";

export const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Anime[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSearch = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      const tv = await searchAnime(query);
      const mv = await searchMovies(query);
      const tvFiltered = (tv || []).filter((a: any) => ANIME_API_MAPPING[a.id] || HIANIME_SEASON_MAP[String(a.id)]);
      const mvFiltered = (mv || []).filter((m: any) => MOVIE_STREAMS[m.id]);
      const combined: Anime[] = [...tvFiltered, ...mvFiltered].slice(0, 8);
      setResults(combined);
      setIsOpen(true);
    };

    const debounce = setTimeout(handleSearch, 300);
    return () => clearTimeout(debounce);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl mx-auto px-8 md:px-16 py-8">
      <div className="relative glass-dark rounded-full overflow-hidden">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-6 bg-transparent border-0 text-lg focus-visible:ring-0"
        />
      </div>

      {/* Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-8 right-8 mt-2 glass-dark rounded-xl overflow-hidden shadow-2xl z-50 max-h-96 overflow-y-auto scrollbar-dark">
          {results.map((anime) => (
            <Link
              key={anime.id}
              to={anime.first_air_date ? `/anime/${anime.id}` : `/anime/${anime.id}/movie`}
              onClick={() => {
                setIsOpen(false);
                setQuery("");
              }}
            >
              <div className="flex items-center gap-4 p-3 hover:bg-accent transition-colors cursor-pointer">
                <img
                  src={getImageUrl(anime.poster_path, "w500")}
                  alt={anime.name || anime.title}
                  className="w-12 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-semibold line-clamp-1">{anime.name || anime.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {(anime.first_air_date || anime.release_date)?.split("-")[0]}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
