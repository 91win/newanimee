export type HianimeEpisode = {
  title: string;
  episodeId: string;
  number: number;
  isFiller: boolean;
  hEpNumericId: number;
};

// TMDB TV ID -> Season -> slug OR part mapping for Hianime
export const HIANIME_SEASON_MAP: Record<string, Record<number, string | Record<number, string>>> = {
  "42509": { 1: "steinsgate-3" },
  "13916": { 1: "death-note-60" },
  "1429": {
    1: "attack-on-titan-112",
    2: "attack-on-titan-season-2-150",
    3: "attack-on-titan-season-3-85",
    4: {
      1: "attack-on-titan-final-season-part-1-15548",
      2: "attack-on-titan-final-season-part-2-17753",
      3: "attack-on-titan-the-final-season-part-3-18329",
    },
  },
  "70881": { 1: "boruto-naruto-next-generations-8143" },
};

export const ANIME_API_MAPPING: Record<number, string> = {
  123249: "my-dress-up-darling",
  85937: "demon-slayer",
  1429: "attack-on-titan",
  13916: "private-death-note",
  131041: "blue-lock",
  73833: "the-ancient-magus-bride",
  236994: "dragon-ball-daima",
  37851: "digimon-fusion",
  284445: "takopis-original-sin",
  62273: "food-wars-shokugeki-no-soma",
  271605: "may-i-ask-for-one-final-thing",
  256721: "gachiakuta",
  207468: "kaiju-no-8",
  95479: "jujutsu-kaisen",
  127532: "solo-leveling",
  223500: "wind-breaker",
  30984: "bleach-thousand-year-blood-war",
  105009: "tokyo-revengers",
  120089: "spy-x-family",
  44872: "idaten-jump",
  61178: "corpse-party",
  66562: "yokai-watch",
  298321: "shinchan-everland",
  65249: "erased",
  299627: "doraemon-specials",
  207564: "reborn-as-a-vending-machine-i-now-wander-the-dungeon",
  99073: "ive-been-killing-slimes-for-300-years-and-maxed-out-my-level",
  212766: "new-saga",
  120241: "akuma-kun",
  36158: "private-ultraviolet-code-044",
  270474: "even-given-the-worthless-appraiser-class-im-actually-the-strongest",
  286723: "welcome-to-the-outcasts-restaurant",
  256109: "teogonia",
  261091: "the-shiunji-family-children",
  238892: "i-parry-everything",
  278816: "the-gorilla-gods-go-to-girl",
  278704: "mobile-suit-gundam-gquuuuuux",
  45790: "jojos-bizarre-adventure",
  235930: "devil-may-cry",
  277881: "the-unaware-atelier-meister",
  239764: "the-magical-girl-and-the-evil-lieutenant-used-to-be-archenemies",
  99778: "the-god-of-high-school",
  237150: "as-a-reincarnated-aristocrat-ill-use-my-appraisal-skill-to-rise-in-the-world",
  202160: "the-maid-i-hired-recently-is-mysterious",
  207784: "delicious-in-dungeon",
  236532: "the-strongest-tanks-labyrinth-raids",
  126437: "aoashi",
  237233: "chillin-in-another-world-with-level-2-super-cheat-powers",
  117933: "summer-time-rendering",
  196400: "mobile-suit-gundam-the-witch-from-mercury",
  235389: "remonster",
  222930: "villainess-level-99",
  50712: "black-butler",
  155942: "handyman-saitou-in-another-world",
  199920: "kamikatsu-working-for-god-in-a-godless-world",
  250994: "ameku-md-doctor-detective",
  196944: "my-happy-marriage",
  122587: "a-couple-of-cuckoos",
  153337: "reign-of-the-seven-spellblades",
  121964: "the-case-study-of-vanitas",
  69295: "masamune-kuns-revenge",
  207743: "ranking-of-kings-the-treasure-chest-of-courage",
  118821: "the-worlds-finest-assassin-gets-reincarnated-in-another-world-as-an-aristocrat",
  112613: "ranking-of-kings",
  98123: "the-daily-life-of-the-immortal-king",
  240125: "trillion-game",
  62110: "assassination-classroom",
  67667: "beyblade-burst",
  56426: "kochikame",
  66251: "monster-kid",
  152487: "tottemo-luckyman",
  63164: "sgt-frog",
  80609: "private-kiteretsu",
  72517: "classroom-of-the-elite",
  114410: "chainsaw-man",
  277222: "catch-me-at-the-ballpark",
  31724: "code-geass-lelouch-of-the-rebellion",
  258348: "clevatess",
  240411: "dan-da-dan",
  76121: "darling-in-the-franxx",
  206629: "days-with-my-stepsister",
  86031: "dr-stone",
  46261: "fairy-tail",
  209867: "frieren-beyond-journeys-end",
  82684: "that-time-i-got-reincarnated-as-a-slime",
  31910: "naruto-shippuden",
  73223: "black-clover",
  254017: "yaiba-samurai-legend",
  71024: "castlevania",
  123548: "castlevania-nocturne",
  213331: "berserk-of-gluttony",
  63926: "one-punch-man",
  220542: "the-apothecary-diaries",
  64196: "overlord",
  65942: "re-zero-starting-life-in-another-world",
  83121: "kaguya-sama-love-is-war",
  232230: "private-lord-of-mysteries",
  60846: "log-horizon",
  204832: "mashle-magic-and-muscles",
  258055: "once-upon-a-witchs-death",
  96316: "rent-a-girlfriend",
  207332: "sakamoto-days",
  205050: "shangri-la-frontier",
  154743: "the-angel-next-door-spoils-me-rotten",
  88803: "vinland-saga",
  205366: "why-raeliana-ended-up-at-the-dukes-mansion",
  217766: "zom-100-bucket-list-of-the-dead",
  249882: "zenshu",
  245842: "wistoria-wand-and-sword",
  242143: "you-are-ms-servant",
  34861: "kurozuka",
  210879: "rurouni-kenshin-2023",
  46298: "hunter-x-hunter",
  110070: "horimiya",
  60863: "haikyu",
  235758: "alya-sometimes-hides-her-feelings-in-Russian",
  121792: "akebis-sailor-uniform",
  88046: "fire-force",
  67075: "mob-psycho-100",
  94664: "mushoku-tensei-jobless-reincarnation",
  208067: "my-love-story-with-yamada-kun-at-lv999",
  65930: "my-hero-academia",
  75775: "junji-ito-collection",
  45782: "sword-art-online",
  94572: "super-shiro",
  93580: "Zinba",
  21409: "Dinosaur King",
  35466: "Ghost Stories",
  249812: "The Grimm Variations",
  30983: "Detective Conan",
  999999: "doraemon",
};

export const SPECIAL_API_ANIME_IDS: number[] = [93580, 21409, 35466, 249812, 30983, 44872, 61178, 66562, 298321, 56426, 66251, 152487, 63164, 65249, 299627, 80609, 37851];

export function convertEpisodeForApi(tmdbId: number, episode: number, season: number): { season: number; episode: number } {
  if (tmdbId === 131041 && episode >= 25 && season === 1) return { season: 2, episode: episode - 24 };
  if (tmdbId === 123249 && episode >= 13 && season === 1) return { season: 2, episode: episode - 12 };
  if (tmdbId === 207468 && episode >= 13 && season === 1) return { season: 2, episode: episode - 12 };
  if (tmdbId === 95479 && episode >= 25 && season === 1) return { season: 2, episode: episode - 24 };
  if (tmdbId === 210879 && episode >= 25 && season === 1) return { season: 2, episode: episode - 24 };
  if (tmdbId === 204832 && episode >= 13 && season === 1) return { season: 2, episode: episode - 12 };
  if (tmdbId === 220542 && episode >= 25 && season === 1) return { season: 2, episode: episode - 24 };
  if (tmdbId === 223500 && episode >= 14 && season === 1) return { season: 2, episode: episode - 13 };
  if (tmdbId === 127532 && episode >= 13 && season === 1) return { season: 2, episode: episode - 12 };
  if (tmdbId === 30984) {
    const part = Math.ceil(episode / 13);
    const ep = ((episode - 1) % 13) + 1;
    return { season: part, episode: ep };
  }
  return { season, episode };
}

export async function resolveEpisodeUrl(tmdbId: number, tmdbSeason: number, tmdbEpisode: number, server: "server1" | "server2" = "server1"): Promise<string | null> {
  const slug = ANIME_API_MAPPING[tmdbId];
  if (!slug) return null;
  let season = tmdbSeason;
  let episode = tmdbEpisode;
  if (tmdbId !== 999999) {
    const conv = convertEpisodeForApi(tmdbId, tmdbEpisode, tmdbSeason);
    season = conv.season;
    episode = conv.episode;
  }
  if (tmdbId === 117933 && tmdbEpisode >= 13) {
    return fetchHindi(slug, season, episode);
  }
  if (SPECIAL_API_ANIME_IDS.includes(tmdbId)) {
    return fetchHindi(slug, season, episode);
  }
  if (tmdbId === 999999) {
    return fetchDoraemon(server, season, episode);
  }
  const url = server === "server2"
    ? `https://animeworld-api-2.vercel.app/api/get-anime-video?animeTitle=${slug}&season=${season}&episode=${episode}`
    : `https://animeworld-api-one.vercel.app/api/get-anime-video?animeTitle=${slug}&season=${season}&episode=${episode}`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      if (tmdbId === 64196 && season >= 4) {
        return fetchHindi(slug, season, episode);
      }
      return null;
    }
    const data = await res.json();
    if (server === "server2") {
      return data?.success && data?.data?.videoUrl ? String(data.data.videoUrl).trim() : null;
    }
    return data?.success && data?.videoUrl ? String(data.videoUrl) : null;
  } catch {
    return null;
  }
}

async function fetchHindi(slug: string, season: number, episode: number): Promise<string | null> {
  try {
    const res = await fetch(`https://anime-india-hindi-api.vercel.app/api/episode?animeTitle=${encodeURIComponent(slug)}&season=${season}&episode=${episode}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data?.url ? String(data.url) : null;
  } catch {
    return null;
  }
}

async function fetchDoraemon(server: "server1" | "server2", season: number, episode: number): Promise<string | null> {
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const res = await fetch(`https://anime-zapi.vercel.app/api/anime?title=doraemon&season=${season}&episode=${episode}`);
      if (!res.ok) continue;
      const data = await res.json();
      if (data?.status === "success" && data[server]) return String(data[server]).trim();
    } catch { continue; }
  }
  return null;
}
export function resolveHSlug(tmdbId: string, season: number, part?: number): string | null {
  const entry = HIANIME_SEASON_MAP[tmdbId];
  if (!entry) return null;
  const seasonEntry = entry[season];
  if (!seasonEntry) return null;
  if (typeof seasonEntry === "string") return seasonEntry;
  const p = part && (seasonEntry as Record<number, string>)[part] ? part : 1;
  return (seasonEntry as Record<number, string>)[p] || null;
}

export async function fetchHianimeEpisodes(slug: string): Promise<HianimeEpisode[]> {
  const base = (import.meta as any).env?.PROD
    ? ((import.meta as any).env?.VITE_HIANIME_BASE_URL || "https://arccrown.vercel.app")
    : "/hianime-api";
  const url = `${base}/api/v2/hianime/anime/${slug}/episodes`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const json = await res.json();
    const list = (json?.data?.episodes ?? []) as Array<{
      title: string;
      episodeId: string;
      number: number;
      isFiller: boolean;
    }>;
    return list.map((e) => ({
      ...e,
      hEpNumericId: extractEpNumber(e.episodeId),
    }));
  } catch {
    return [];
  }
}

export function getMegaPlayUrl(hEpNumericId: number, language: "sub" | "dub"): string {
  return `https://megaplay.buzz/stream/s-2/${hEpNumericId}/${language}`;
}

function extractEpNumber(episodeId: string): number {
  const match = episodeId.match(/\bep=(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export const MOVIE_STREAMS: Record<number, string> = {
  38142: "https://short.icu/GI_qZzYBH",
  667520: "https://short.icu/z1uUZ-VJl",
  1263421: "https://short.icu/0oFZ71D_8",
  812225: "https://short.icu/uVtKBg4RN",
  1104844: "https://short.icu/kjRIBmExv",
  912598: "https://abysscdn.com/?v=iLsnt9vF4",
  239526: "https://short.icu/WO2xk6LzS",
  115969: "https://vgjbjb.rpmplay.me/#qxlgi&dl",
  79707: "https://abysscdn.com/?v=g81e0BFNX",
  11299: "https://short.icu/LqFmnKIVf",
  1059572: "https://play.zephyrflick.top/video/0c74cc4886ecdb7908471597547fe946",
  1221404: "https://play.zephyrflick.top/video/3f258712c3ba708ba78a60afde94352a",
  955666: "https://play.zephyrflick.top/video/918d58be2384bacb0c9bfc0481364d1a",
  117087: "https://play.zephyrflick.top/video/c1adc7e5ae982a010af2eb442b583640",
  117084: "https://play.zephyrflick.top/video/b980be726641e1ce5cfa8dde32ee3bcf",
  128868: "https://play.zephyrflick.top/video/a97ea3db450da9d3c22cc7b158f4d515",
  507562: "https://play.zephyrflick.top/video/ded6533f55f0bc8f8d6110aeba1b878c",
  731249: "https://play.zephyrflick.top/video/2602fd311d93e2b8ccbbc9165e0ad653",
  128875: "https://play.zephyrflick.top/video/b0e864a6eccfc779c8119f5a4468797f",
  128878: "https://play.zephyrflick.top/video/08823e44200e4d4e71674e8104eff7dd",
  424656: "https://play.zephyrflick.top/video/ea2d131c2a2c1b6b2956919af13a76c5",
  163754: "https://play.zephyrflick.top/video/d0d80c2a8e1344d9026b2b1261a070f2",
  128871: "https://play.zephyrflick.top/video/d44003cb6be8cff88c4f9ef9fd31b820",
  596302: "https://play.zephyrflick.top/video/695553c0c5ba292284a3e1e64da6ed47",
  305143: "https://play.zephyrflick.top/video/7884effb9452a6d7a7a79499ef854afd",
  453575: "https://play.zephyrflick.top/video/8f1bac3967e0ff70ebc09d8ca5e08633",
  163772: "https://play.zephyrflick.top/video/eb352bcf0192b4f307d42f4033208256",
  160446: "https://play.zephyrflick.top/video/7507dafaedac784a18c852536bbd3c88",
  128884: "https://play.zephyrflick.top/video/c1adc7e5ae982a010af2eb442b583640",
  128867: "https://play.zephyrflick.top/video/ba7c5aeabab9e58da4b978a8242da52e",
  371236: "https://play.zephyrflick.top/video/b27c40f1f7fb35fcf65d89dc29748e29",
  89458: "https://play.zephyrflick.top/video/ce758408f6ef98d7c7a7b786eca7b3a8",
  128887: "https://play.zephyrflick.top/video/23d6c2965508b167da9c4bdcef3a2aa3",
  795564: "https://play.zephyrflick.top/video/089234f71dea0ae931a029e8a3a45502",
  117352: "https://play.zephyrflick.top/video/9e7a5230cbf7fe37e92974e2c2a3ac94",
  37280: "https://play.zephyrflick.top/video/0e762b65028402721e10bbc97ede52b7",
  109526: "https://play.zephyrflick.top/video/e6c19a87ef9e816e02ce247d4f41d38a",
  128881: "https://play.zephyrflick.top/video/1de77f62112ca5add5de20c6074f34b6",
  104154: "https://play.zephyrflick.top/video/f18a6d1cde4b205199de8729a6637b42",
  163786: "https://play.zephyrflick.top/video/bdd1b613ee6fcac7694cf648430358ce",
  512788: "https://abysscdn.com/?v=7R05HASU9",
  20677: "https://play.zephyrflick.top/video/1686c5ec96f728148f941ab2b0f2cc35",
  32022: "https://play.zephyrflick.top/video/052a1a3c0142ad636571f88ea2506eac",
  39202: "https://play.zephyrflick.top/video/7cff4ce87d7f2179d73e7959bf213529",
  257512: "https://play.zephyrflick.top/video/d79e8872a4088f54a84bc69df386e23e",
  228805: "https://play.zephyrflick.top/video/ebb1479b12e33aebadde5d35e3c5e3e4",
  316873: "https://play.zephyrflick.top/video/c8713899f5d7bf79084d5550b0461b65",
  903939: "https://play.zephyrflick.top/video/cbd37fc75cd08ceff5c904ec09374997",
  438058: "https://play.zephyrflick.top/video/ce18a8c5b7f2ae619db847f59eb49353",
  374856: "https://play.zephyrflick.top/video/50a889faa543a3d86525f9325e47e593",
  122583: "https://play.zephyrflick.top/video/c2be0c8ff27074343b8218c3b01bb3d0",
  21452: "https://play.zephyrflick.top/video/e17343fd137bd00f14b47f1ea35ec3ca",
  28808: "https://play.zephyrflick.top/video/731d7f5490a6e7b524a9f2dba421edbf",
  26662: "https://play.zephyrflick.top/video/a868d710aa4ef67a68807ce4fe8bd0da",
  662638: "https://play.zephyrflick.top/video/732586672f67e2d70dc6f03919651783",
  21422: "https://play.zephyrflick.top/video/22781293bd688d958f3be27e4c26d2c3",
  493006: "https://play.zephyrflick.top/video/3251b4976f4b163ea8a8eadc83115c49",
  97787: "https://short.icu/RHt958G-H",
  357400: "https://short.icu/1xKbu2b-4",
  372752: "https://short.icu/4X5HXUhHk",
  378106: "https://short.icu/IkTRUIP6Y",
  422347: "https://short.icu/ZhhRtZrrd",
  461758: "https://short.icu/M1h1_gWXT",
  481760: "https://megaplay.buzz/stream/s-2/57999/dub",
  571265: "https://dorax.rpmplay.xyz/#8j1xp",
  70841: "https://dorax.rpmplay.xyz/#gabod&dl",
  1148677: "https://dorax.rpmplay.xyz/#di1xw",
  782054: "https://megaplay.buzz/stream/s-2/96989/sub",
  1030587: "https://zoro.rpmplay.xyz/#zolu1&dl",
  1372489: "https://short.icu/2fLpE5W6e",
  285812: "https://zoro.rpmplay.xyz/#m5g3r&dl",
  161707: "https://zoro.rpmplay.xyz/#9hses&dl",
  142527: "https://zoro.rpmplay.xyz/#wlzrj&dl",
  384345: "https://megaplay.buzz/stream/s-2/58058/sub",
  147576: "https://zoro.rpmplay.xyz/#a1qni&dl",
  106164: "https://zoro.rpmplay.xyz/#gt5sa&dl",
  136686: "https://zoro.rpmplay.xyz/#9hput&dl",
  160642: "https://zoro.rpmplay.xyz/#e6nd1&dl",
  134162: "https://zoro.rpmplay.xyz/#zoltt&dl",
  72565: "https://zoro.rpmplay.xyz/#nr6zg&dl",
  31352: "https://zoro.rpmplay.xyz/#h9df1&dl",
  162095: "https://zoro.rpmplay.xyz/#y3c1e&dl",
  163394: "https://zoro.rpmplay.xyz/#8ibjg&dl",
  88625: "https://megaplay.buzz/stream/s-2/72788/sub",
  161822: "https://zoro.rpmplay.xyz/#9hptr&dl",
  98613: "https://zoro.rpmplay.xyz/#kvfb1&dl",
  162092: "https://zoro.rpmplay.xyz/#xb81x&dl",
  162072: "https://zoro.rpmplay.xyz/#6erpt&dl",
  192904: "https://zoro.rpmplay.xyz/#nr69f&dl",
  575222: "https://zoro.rpmplay.xyz/#8ibzf&dl",
  162069: "https://zoro.rpmplay.xyz/#wlz5w&dl",
  64789: "https://zoro.rpmplay.xyz/#tgmcx&dl",
  188403: "https://zoro.rpmplay.xyz/#3ysa9&dl",
  462677: "https://zoro.rpmplay.xyz/#xb8dt&dl",
  105444: "https://gradehgplus.com/e/xkwfmlh4pe7p",
  86184: "https://zoro.rpmplay.xyz/#qj16a&dl",
  161704: "https://zoro.rpmplay.xyz/#bxip1&dl",
  682153: "https://megaplay.buzz/stream/s-2/72781/sub",
  52795: "https://zoro.rpmplay.xyz/#ozwgr&dl",
  218726: "https://zoro.rpmplay.xyz/#a1qmr&dl",
  350650: "https://zoro.rpmplay.xyz/#wlz5z&dl",
  161715: "https://zoro.rpmplay.xyz/#6ersu&dl",
  495925: "https://wishonly.site/e/i1nfw568cima",
  162103: "https://zoro.rpmplay.xyz/#wlzv9&dl",
  136241: "https://zoro.rpmplay.xyz/#fuvre&dl",
  15137: "https://play.zephyrflick.top/video/4ebccfb3e317c7789f04f7a558df4537",
  22843: "https://play.zephyrflick.top/video/ed57844fa5e051809ead5aa7e3e1d555",
  75629: "https://play.zephyrflick.top/video/453fadbd8a1a3af50a9df4df899537b5",
  283566: "https://play.zephyrflick.top/video/bd70364a8fcba02366697df66f50b4d4",
  513347: "https://abysscdn.com/?v=Hk8JVpsGi",
  80518: "https://abysscdn.com/?v=0IJ06MhbU",
  92321: "https://dorax.rpmplay.xyz/#ych1t",
  504253: "https://short.icu/WN0tdcmLE",
  374853: "https://short.icu/mOsUKUdla",
  652837: "https://short.icu/qJzhtwg5i",
  1244492: "https://short.icu/zRulS7YZp",
  1165642: "https://streamup.ws/ThX0Z1l6fvtKz",
  1027159: "https://short.icu/5S21Jb7WR",
  417179: "https://play.zephyrflick.top/video/32b991e5d77ad140559ffb95522992d0",
  989730: "https://short.icu/qZ4bSkf5j",
  1231574: "https://play.zephyrflick.top/video/71560ce98c8250ce57a6a970c9991a5f",
  20982: "https://dorax.rpmplay.xyz/#tllz9d",
  16907: "https://short.icu/4ZIz8nAtc",
  900667: "https://short.icu/5fLtcjKl0",
  23446: "https://short.icu/DvmXos_ZC",
  419094: "https://abysscdn.com/?v=EkexOvmZ7",
  1014505: "https://megaplay.buzz/stream/s-2/19262/sub",
  4977: "https://vgjbjb.rpmplay.me/#ckpqk&dl",
  10991: "https://short.icu/VCO1qjuO0",
  12600: "https://short.icu/SHIhOtec8",
  33875: "https://short.icu/1Mae3balg",
  16808: "https://short.icu/ZKzMvZl0p",
  12599: "https://short.icu/Z6e8WcyCj",
  115223: "https://short.icu/6YjYwB94-",
  303903: "https://short.icu/Hm7frSu7K",
  227679: "https://short.icu/I0PsneNlK",
  350499: "https://short.icu/B8Kpl2bcn",
  436931: "https://short.icu/zJTQ2ts2c",
  150213: "https://short.icu/_3u-8cNIQ",
  571891: "https://short.icu/qEI-NsRrQ",
  662708: "https://short.icu/blDPzy6Lu",
  494407: "https://short.icu/Llu1E1MU0",
  382190: "https://short.icu/LtWzKB2Lk",
  39057: "https://short.icu/VCDPHnj0j",
  34065: "https://short.icu/V4nXo82Mj",
  47292: "https://short.icu/Qbhd8zrh1",
  36218: "https://short.icu/Dj6ukIf0c",
  34067: "https://short.icu/SggfCf2wK",
  10228: "https://short.icu/9DOgvXzcQ",
  25961: "https://short.icu/moHa2fT_u",
  50087: "https://short.icu/vi3jzd4dc",
  12429: "https://filemoon.nl/e/unvizgs43dzl",
  128: "https://abysscdn.com/?v=94bgHkuXQ",
  530079: "https://abysscdn.com/?v=qdaf9NZ_R",
  1557006: "https://dorax.rpmplay.xyz/#9jsab",
  459290: "https://play.zephyrflick.top/video/026a39ae63343c68b5223a95f3e17616",
  344967: "https://play.zephyrflick.top/video/18bb68e2b38e4a8ce7cf4f6b2625768c",
  1062807: "https://short.icu/TPyS6K-BW",
  265712: "https://zoro.rpmplay.xyz/#e6ncw&dl",
  728754: "https://zoro.rpmplay.xyz/#cs3z3&dl",
  798544: "https://abysscdn.com/?v=tyS9qbW6G",
  916224: "https://short.icu/oibQ8X4EQ",
  13980: "https://dorax.rpmplay.xyz/#x8ydu",
  257475: "https://abysscdn.com/?v=CVS3_rp_Y",
  876792: "https://abysscdn.com/?v=JmQt1ZdzZ",
  198375: "https://short.icu/oxumAiOI0g",
  472516: "https://short.icu/E_cZVe-3c",
  141141: "https://dorax.rpmplay.xyz/#tmtjw",
  60132: "https://dorax.rpmplay.xyz/#nzwqe",
  553833: "https://abysscdn.com/?v=bvKeVxZAo",
  666243: "https://play.zephyrflick.top/video/92f54963fc39a9d87c2253186808ea61",
  13398: "https://short.icu/DnMnbn8kE",
  568160: "https://abysscdn.com/?v=X7nfguwas",
  358651: "https://dorax.rpmplay.xyz/#hgo1g"
};

export function resolveMovieUrl(id: number): string | null {
  return MOVIE_STREAMS[id] || null;
}