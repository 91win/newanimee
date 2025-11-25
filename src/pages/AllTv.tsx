import { useEffect, useState } from "react";
import { fetchMultipleAnime, getImageUrl, Anime } from "@/lib/tmdb";
import { ANIME_API_MAPPING, HIANIME_SEASON_MAP } from "@/lib/streaming";
import { Link } from "react-router-dom";

export default function AllTv() {
  const [list, setList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const apiIds = Object.keys(ANIME_API_MAPPING).map((s) => parseInt(s, 10));
      const hIds = Object.keys(HIANIME_SEASON_MAP).map((s) => parseInt(s, 10));
      const ids = Array.from(new Set([...apiIds, ...hIds]));
      const data = await fetchMultipleAnime(ids, "tv");
      setList(data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen px-8 md:px-16 py-12">
      <h1 className="text-4xl font-black uppercase tracking-tight mb-8">TV Shows</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {list.map((item) => (
          <Link key={item.id} to={`/anime/${item.id}`}>
            <div className="group relative aspect-[2/3] overflow-hidden rounded-lg glass-dark cursor-pointer">
              <img src={getImageUrl(item.poster_path, "w500")} alt={item.title || item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-sm line-clamp-2">{item.title || item.name}</h3>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}