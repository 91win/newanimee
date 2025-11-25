import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Episode, fetchAnimeEpisodes, getImageUrl } from "@/lib/tmdb";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { resolveEpisodeUrl, resolveHSlug, fetchHianimeEpisodes, getMegaPlayUrl } from "@/lib/streaming";
import { Play } from "lucide-react";

type Props = {
  tmdbId: number;
  season: number;
  title: string;
  order?: "asc" | "desc";
  maxItems?: number;
};

export const EpisodesStripSection = ({ tmdbId, season, title, order = "desc", maxItems = 12 }: Props) => {
  const [items, setItems] = useState<Array<{ ep: Episode; url: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const seasonData = await fetchAnimeEpisodes(tmdbId, season);
        const eps: Episode[] = (seasonData?.episodes || []) as Episode[];
        const filtered = eps.filter((e) => !!e?.still_path);
        const sorted = filtered.sort((a, b) => order === "desc" ? b.episode_number - a.episode_number : a.episode_number - b.episode_number);
        const pick = sorted.slice(0, maxItems);

        const results: Array<{ ep: Episode; url: string }> = [];
        for (const ep of pick) {
          let url: string | null = await resolveEpisodeUrl(tmdbId, season, ep.episode_number, "server1");
          if (!url) url = await resolveEpisodeUrl(tmdbId, season, ep.episode_number, "server2");
          if (!url) {
            const slug = resolveHSlug(String(tmdbId), season);
            if (slug) {
              try {
                const heps = await fetchHianimeEpisodes(slug);
                const match = heps.find((e) => e.number === ep.episode_number);
                if (match) url = getMegaPlayUrl(match.hEpNumericId, "sub");
              } catch { /* ignore */ }
              }
          }
          if (url) results.push({ ep, url });
        }
        setItems(results);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [tmdbId, season, order, maxItems]);

  if (loading || items.length === 0) return null;

  return (
    <section className="group px-8 md:px-16 py-12">
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6">{title}</h2>
      <Carousel className="w-full" opts={{ align: "start", loop: false }}>
        <CarouselContent>
          {items.map(({ ep }) => (
            <CarouselItem key={ep.id} className="basis-auto">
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
  );
};