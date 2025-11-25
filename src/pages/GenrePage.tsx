import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchAnimeByGenre, getImageUrl, Anime, ANIME_GENRES } from "@/lib/tmdb";
import { ANIME_API_MAPPING, HIANIME_SEASON_MAP } from "@/lib/streaming";

export default function GenrePage() {
  const { genreId } = useParams();
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  const genre = ANIME_GENRES.find((g) => g.id === parseInt(genreId || "0"));

  useEffect(() => {
    const loadAnime = async () => {
      if (!genreId) return;
      const data = await fetchAnimeByGenre(parseInt(genreId));
      const filtered = (data || []).filter((a: any) => ANIME_API_MAPPING[a.id] || HIANIME_SEASON_MAP[String(a.id)]);
      setAnimeList(filtered);
      setLoading(false);
    };
    loadAnime();
  }, [genreId]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen px-8 md:px-16 py-12">
      <h1 className="text-4xl font-black uppercase tracking-tight mb-8">
        {genre?.name || "Genre"}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {animeList.map((anime) => (
          <Link key={anime.id} to={`/anime/${anime.id}`}>
            <div className="group relative aspect-[2/3] overflow-hidden rounded-lg glass-dark cursor-pointer">
              <img
                src={getImageUrl(anime.poster_path, "w500")}
                alt={anime.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-sm line-clamp-2">{anime.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted-foreground">
                      ⭐ {anime.vote_average.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
