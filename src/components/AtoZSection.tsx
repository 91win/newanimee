import { useState } from "react";
import { searchAnime, searchMovies, getImageUrl, Anime } from "@/lib/tmdb";
import { Link } from "react-router-dom";
import { ANIME_API_MAPPING, MOVIE_STREAMS, HIANIME_SEASON_MAP } from "@/lib/streaming";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");

export const AtoZSection = () => {
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLetterClick = async (letter: string) => {
    setSelectedLetter(letter);
    setLoading(true);
    const q = letter === "#" ? "anime" : letter;
    const tv = await searchAnime(q);
    const mv = await searchMovies(q);
    const tvFiltered = (tv || []).filter((a: any) => ANIME_API_MAPPING[a.id] || HIANIME_SEASON_MAP[String(a.id)]);
    const mvFiltered = (mv || []).filter((m: any) => MOVIE_STREAMS[m.id]);
    const combined: Anime[] = [...tvFiltered, ...mvFiltered].slice(0, 20);
    setResults(combined);
    setLoading(false);
  };

  return (
    <section className="px-8 md:px-16 py-16">
      <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Browse A-Z</h2>

      {/* Alphabet Row */}
      <div className="flex gap-2 mb-8 flex-nowrap overflow-x-auto hide-scrollbar">
        {alphabet.map((letter) => (
          <button
            key={letter}
            onClick={() => handleLetterClick(letter)}
            className={`w-10 h-10 rounded-lg font-bold text-base transition-all ${
              selectedLetter === letter
                ? "bg-primary text-primary-foreground scale-110"
                : "glass-dark hover:bg-accent"
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading && <div className="text-center py-8">Loading...</div>}
      {!loading && results.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4">
          {results.map((anime) => (
            <Link key={anime.id} to={anime.first_air_date ? `/anime/${anime.id}` : `/anime/${anime.id}/movie`}>
              <div className="group relative aspect-[2/3] overflow-hidden rounded-lg glass-dark cursor-pointer">
                <img
                  src={getImageUrl(anime.poster_path, "w500")}
                  alt={anime.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="font-bold text-xs line-clamp-2">{anime.name || anime.title}</h3>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
