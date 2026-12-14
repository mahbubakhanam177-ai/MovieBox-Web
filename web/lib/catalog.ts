import type { Channel, Title } from "./types";

const Q4 = ["4K", "1080p", "720p", "480p"];
const Q2 = ["1080p", "720p", "480p"];
const S_EN = ["English"];
const S_MULTI = ["English", "Bangla", "Hindi", "Spanish"];
const S_ASIAN = ["English", "Bangla", "Korean", "Japanese"];

export const TITLES: Title[] = [
  // ---------------- Movies ----------------
  { id: "m-dune2", title: "Dune: Part Two", kind: "movie", year: 2024, rating: 8.5, genres: ["Sci-Fi", "Adventure"], blurb: "Paul Atreides unites with the Fremen to wage war against the House Harkonnen and wrest control of Arrakis and its spice.", runtime: "2h 46m", quality: Q4, subs: S_MULTI, featured: true, trending: true },
  { id: "m-inception", title: "Inception", kind: "movie", year: 2010, rating: 8.8, genres: ["Sci-Fi", "Thriller"], blurb: "A thief who steals corporate secrets through dream-sharing technology is given one last job: plant an idea inside a target's subconscious.", runtime: "2h 28m", quality: Q4, subs: S_MULTI, featured: true, trending: true },
  { id: "m-interstellar", title: "Interstellar", kind: "movie", year: 2014, rating: 8.7, genres: ["Sci-Fi", "Drama"], blurb: "As Earth becomes uninhabitable, a team of explorers travels through a wormhole in search of a new home for humanity.", runtime: "2h 49m", quality: Q4, subs: S_MULTI, featured: true, trending: true },
  { id: "m-darkknight", title: "The Dark Knight", kind: "movie", year: 2008, rating: 9.0, genres: ["Action", "Crime"], blurb: "Batman faces the Joker, a criminal mastermind who plunges Gotham into anarchy and tests the line between hero and vigilante.", runtime: "2h 32m", quality: Q4, subs: S_MULTI, featured: true, trending: true },
  { id: "m-oppenheimer", title: "Oppenheimer", kind: "movie", year: 2023, rating: 8.4, genres: ["Drama", "History"], blurb: "The story of J. Robert Oppenheimer and the Manhattan Project, and the moral fallout that followed the atomic age.", runtime: "3h 0m", quality: Q4, subs: S_MULTI, fresh: true },
  { id: "m-parasite", title: "Parasite", kind: "movie", year: 2019, rating: 8.5, genres: ["Thriller", "Drama"], blurb: "A poor family schemes their way into the household of a wealthy one, until a hidden truth upends everything.", runtime: "2h 12m", country: "South Korea", quality: Q4, subs: S_MULTI },
  { id: "m-eeaaoo", title: "Everything Everywhere All at Once", kind: "movie", year: 2022, rating: 7.8, genres: ["Sci-Fi", "Comedy"], blurb: "A laundromat owner discovers she must connect with parallel-universe versions of herself to stop a cosmic collapse.", runtime: "2h 19m", quality: Q2, subs: S_MULTI, fresh: true },
  { id: "m-blade2049", title: "Blade Runner 2049", kind: "movie", year: 2017, rating: 8.0, genres: ["Sci-Fi", "Mystery"], blurb: "A young blade runner unearths a secret that sends him hunting for a legend missing for thirty years.", runtime: "2h 44m", quality: Q4, subs: S_MULTI },
  { id: "m-madmax", title: "Mad Max: Fury Road", kind: "movie", year: 2015, rating: 8.1, genres: ["Action", "Adventure"], blurb: "A drifter and a runaway commander flee a tyrant across the wasteland in a single, relentless chase.", runtime: "2h 0m", quality: Q4, subs: S_MULTI, trending: true },
  { id: "m-whiplash", title: "Whiplash", kind: "movie", year: 2014, rating: 8.5, genres: ["Drama", "Music"], blurb: "A young drummer enrolls at a cut-throat conservatory where an instructor pushes him past every limit he has.", runtime: "1h 46m", quality: Q4, subs: S_MULTI },
  { id: "m-lalaland", title: "La La Land", kind: "movie", year: 2016, rating: 8.0, genres: ["Romance", "Music"], blurb: "A jazz pianist and an aspiring actress fall in love while chasing dreams that keep pulling them apart.", runtime: "2h 8m", quality: Q4, subs: S_MULTI },
  { id: "m-getout", title: "Get Out", kind: "movie", year: 2017, rating: 7.7, genres: ["Horror", "Thriller"], blurb: "A weekend visit to his girlfriend's family estate turns into a nightmare for a young photographer.", runtime: "1h 44m", quality: Q2, subs: S_MULTI },
  { id: "m-knivesout", title: "Knives Out", kind: "movie", year: 2019, rating: 7.9, genres: ["Mystery", "Comedy"], blurb: "A private detective investigates the death of a crime novelist whose eccentric family all had reasons to kill him.", runtime: "2h 10m", quality: Q2, subs: S_MULTI },
  { id: "m-spiderverse", title: "Spider-Man: Into the Spider-Verse", kind: "movie", year: 2018, rating: 8.4, genres: ["Animation", "Action"], blurb: "Teen Miles Morales becomes Spider-Man and joins heroes from other dimensions to save all realities.", runtime: "1h 57m", quality: Q4, subs: S_MULTI, trending: true },
  { id: "m-endgame", title: "Avengers: Endgame", kind: "movie", year: 2019, rating: 8.4, genres: ["Action", "Sci-Fi"], blurb: "The remaining Avengers attempt one final plan to undo Thanos' snap and restore the universe.", runtime: "3h 1m", quality: Q4, subs: S_MULTI },
  { id: "m-topgun", title: "Top Gun: Maverick", kind: "movie", year: 2022, rating: 8.2, genres: ["Action", "Drama"], blurb: "After thirty years, Maverick trains a squad of young pilots for a mission that demands the impossible.", runtime: "2h 10m", quality: Q4, subs: S_MULTI, fresh: true },
  { id: "m-johnwick", title: "John Wick", kind: "movie", year: 2014, rating: 7.4, genres: ["Action", "Crime"], blurb: "A retired hitman returns to the underworld on a path of vengeance after his dog is stolen.", runtime: "1h 41m", quality: Q2, subs: S_MULTI },

  // ---------------- TV Series ----------------
  { id: "t-breakingbad", title: "Breaking Bad", kind: "tv", year: 2008, rating: 9.5, genres: ["Crime", "Drama"], blurb: "A chemistry teacher diagnosed with cancer partners with a former student to build a methamphetamine empire.", seasons: 5, episodes: [7, 13, 13, 13, 16], quality: Q4, subs: S_MULTI, featured: true, trending: true },
  { id: "t-strangerthings", title: "Stranger Things", kind: "tv", year: 2016, rating: 8.7, genres: ["Sci-Fi", "Horror"], blurb: "Kids in 1980s Indiana confront supernatural forces, secret experiments, and a world called the Upside Down.", seasons: 4, episodes: [8, 9, 8, 9], quality: Q4, subs: S_MULTI, trending: true },
  { id: "t-lastofus", title: "The Last of Us", kind: "tv", year: 2023, rating: 8.7, genres: ["Drama", "Horror"], blurb: "A hardened smuggler escorts a teenage girl across a ruined America ravaged by a fungal pandemic.", seasons: 2, episodes: [9, 7], quality: Q4, subs: S_MULTI, fresh: true, trending: true },
  { id: "t-severance", title: "Severance", kind: "tv", year: 2022, rating: 8.7, genres: ["Sci-Fi", "Thriller"], blurb: "Office workers surgically split their memories between work and personal life, until one begins to question the split.", seasons: 2, episodes: [9, 10], quality: Q4, subs: S_MULTI, fresh: true },
  { id: "t-got", title: "Game of Thrones", kind: "tv", year: 2011, rating: 9.2, genres: ["Fantasy", "Drama"], blurb: "Noble families wage war for the Iron Throne while an ancient threat gathers beyond the northern wall.", seasons: 8, episodes: [10, 10, 10, 10, 10, 10, 7, 6], quality: Q2, subs: S_MULTI },
  { id: "t-peaky", title: "Peaky Blinders", kind: "tv", year: 2013, rating: 8.8, genres: ["Crime", "Drama"], blurb: "In post-war Birmingham, the Shelby crime family claws its way from the racetracks to respectability.", seasons: 6, episodes: [6, 6, 6, 6, 6, 6], quality: Q2, subs: S_MULTI },
  { id: "t-chernobyl", title: "Chernobyl", kind: "tv", year: 2019, rating: 9.4, genres: ["Drama", "History"], blurb: "The true story of the 1986 nuclear disaster and the people who fought to contain the unthinkable.", seasons: 1, episodes: [5], quality: Q4, subs: S_MULTI },
  { id: "t-dark", title: "Dark", kind: "tv", year: 2017, rating: 8.7, genres: ["Sci-Fi", "Mystery"], blurb: "Four families in a small German town unravel a time-travel conspiracy spanning three generations.", seasons: 3, episodes: [10, 8, 8], country: "Germany", quality: Q2, subs: S_MULTI },
  { id: "t-moneyheist", title: "Money Heist", kind: "tv", year: 2017, rating: 8.2, genres: ["Crime", "Thriller"], blurb: "A mastermind called The Professor recruits eight thieves for the biggest heist in history at the Royal Mint.", seasons: 5, episodes: [13, 9, 8, 10, 10], country: "Spain", quality: Q2, subs: S_MULTI },
  { id: "t-office", title: "The Office", kind: "tv", year: 2005, rating: 9.0, genres: ["Comedy"], blurb: "A mockumentary peek into the everyday absurdity of a paper company branch and its hapless manager.", seasons: 9, episodes: [6, 22, 25, 19, 26, 26, 24, 24, 23], quality: ["1080p", "720p"], subs: S_EN },
  { id: "t-tedlasso", title: "Ted Lasso", kind: "tv", year: 2020, rating: 8.8, genres: ["Comedy", "Sport"], blurb: "An American football coach takes charge of an English Premier League club armed only with relentless optimism.", seasons: 3, episodes: [10, 12, 12], quality: Q4, subs: S_MULTI },
  { id: "t-arcane", title: "Arcane", kind: "tv", year: 2021, rating: 9.0, genres: ["Animation", "Action"], blurb: "Two sisters end up on opposite sides of a war between utopian Piltover and the undercity of Zaun.", seasons: 2, episodes: [9, 9], quality: Q4, subs: S_MULTI, trending: true },
  { id: "t-squidgame", title: "Squid Game", kind: "tv", year: 2021, rating: 8.0, genres: ["Thriller", "Drama"], blurb: "Hundreds of desperate players accept an invitation to compete in deadly children's games for a fortune.", seasons: 3, episodes: [9, 7, 6], country: "South Korea", quality: Q4, subs: S_ASIAN, trending: true },
  { id: "t-wednesday", title: "Wednesday", kind: "tv", year: 2022, rating: 8.1, genres: ["Comedy", "Fantasy"], blurb: "Wednesday Addams navigates a peculiar boarding school while solving a monstrous mystery.", seasons: 2, episodes: [8, 8], quality: Q4, subs: S_MULTI, fresh: true },

  // ---------------- Anime ----------------
  { id: "a-aot", title: "Attack on Titan", kind: "anime", year: 2013, rating: 9.1, genres: ["Action", "Dark Fantasy"], blurb: "Humanity fights for survival behind giant walls against man-eating Titans, and the secret behind them.", seasons: 4, episodes: [25, 12, 28, 28], country: "Japan", quality: Q4, subs: S_ASIAN, featured: true, trending: true },
  { id: "a-fmab", title: "Fullmetal Alchemist: Brotherhood", kind: "anime", year: 2009, rating: 9.1, genres: ["Adventure", "Fantasy"], blurb: "Two brothers search for the Philosopher's Stone to restore their bodies after a forbidden alchemy experiment.", seasons: 1, episodes: [64], country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-deathnote", title: "Death Note", kind: "anime", year: 2006, rating: 9.0, genres: ["Thriller", "Supernatural"], blurb: "A student finds a notebook that kills anyone whose name is written in it, and a genius detective hunts him.", seasons: 1, episodes: [37], country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-steinsgate", title: "Steins;Gate", kind: "anime", year: 2011, rating: 9.0, genres: ["Sci-Fi", "Thriller"], blurb: "A self-styled mad scientist discovers his microwave can send messages to the past, with devastating consequences.", seasons: 1, episodes: [24], country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-spirited", title: "Spirited Away", kind: "anime", year: 2001, rating: 8.6, genres: ["Fantasy", "Adventure"], blurb: "A ten-year-old girl wanders into a world of spirits and must work in a bathhouse to free her parents.", runtime: "2h 5m", country: "Japan", quality: Q4, subs: S_ASIAN, trending: true },
  { id: "a-yourname", title: "Your Name", kind: "anime", year: 2016, rating: 8.4, genres: ["Romance", "Fantasy"], blurb: "A city boy and a country girl suddenly begin swapping bodies, and race to find each other across time.", runtime: "1h 46m", country: "Japan", quality: Q4, subs: S_ASIAN, trending: true },
  { id: "a-demonslayer", title: "Demon Slayer", kind: "anime", year: 2019, rating: 8.6, genres: ["Action", "Supernatural"], blurb: "Tanjiro joins the Demon Slayer Corps after a demon destroys his family and turns his sister.", seasons: 5, episodes: [26, 25, 11, 11, 8], country: "Japan", quality: Q4, subs: S_ASIAN, trending: true },
  { id: "a-jjk", title: "Jujutsu Kaisen", kind: "anime", year: 2020, rating: 8.5, genres: ["Action", "Supernatural"], blurb: "A student swallows a cursed finger and joins a secret school of sorcerers fighting curses born of human malice.", seasons: 2, episodes: [24, 23], country: "Japan", quality: Q4, subs: S_ASIAN, fresh: true },
  { id: "a-cowboybebop", title: "Cowboy Bebop", kind: "anime", year: 1998, rating: 8.9, genres: ["Sci-Fi", "Noir"], blurb: "A bounty hunter crew drifts across the solar system, chased by debts and unfinished pasts.", seasons: 1, episodes: [26], country: "Japan", quality: ["1080p", "720p"], subs: S_ASIAN },
  { id: "a-frieren", title: "Frieren: Beyond Journey's End", kind: "anime", year: 2023, rating: 9.0, genres: ["Fantasy", "Adventure"], blurb: "An elven mage who outlived her hero party sets out to understand the humans she barely took time to know.", seasons: 1, episodes: [28], country: "Japan", quality: Q4, subs: S_ASIAN, fresh: true, trending: true },
  { id: "a-onepiece", title: "One Piece", kind: "anime", year: 1999, rating: 8.9, genres: ["Adventure", "Fantasy"], blurb: "Monkey D. Luffy sails the Grand Line with his crew of pirates chasing the legendary treasure, One Piece.", seasons: 21, episodes: [61, 16, 10, 9], country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-spyfamily", title: "Spy x Family", kind: "anime", year: 2022, rating: 8.4, genres: ["Comedy", "Action"], blurb: "A master spy builds a fake family to complete a mission, unaware his wife and daughter hide secrets of their own.", seasons: 3, episodes: [12, 12, 13], country: "Japan", quality: Q4, subs: S_ASIAN, fresh: true },
  { id: "a-chainsaw", title: "Chainsaw Man", kind: "anime", year: 2022, rating: 8.5, genres: ["Action", "Horror"], blurb: "Denji fuses with his chainsaw devil dog and joins Public Safety's devil hunters on brutal contracts.", seasons: 1, episodes: [12], country: "Japan", quality: Q4, subs: S_ASIAN, fresh: true },
  { id: "a-silentvoice", title: "A Silent Voice", kind: "anime", year: 2016, rating: 8.1, genres: ["Drama", "Romance"], blurb: "A former bully seeks redemption by befriending the deaf classmate he once tormented.", runtime: "2h 10m", country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-mononoke", title: "Princess Mononoke", kind: "anime", year: 1997, rating: 8.4, genres: ["Fantasy", "Adventure"], blurb: "A cursed prince is caught between an iron town and the ancient forest gods fighting for survival.", runtime: "2h 14m", country: "Japan", quality: Q4, subs: S_ASIAN },
  { id: "a-mob", title: "Mob Psycho 100", kind: "anime", year: 2016, rating: 8.6, genres: ["Comedy", "Supernatural"], blurb: "A shy middle-schooler with overwhelming psychic power works for a bogus exorcist to learn what power is for.", seasons: 3, episodes: [12, 13, 12], country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-haikyu", title: "Haikyu!!", kind: "anime", year: 2014, rating: 8.7, genres: ["Sport", "Comedy"], blurb: "A short but soaring volleyball player joins Karasuno High to chase his dream of national glory.", seasons: 4, episodes: [25, 25, 25, 25], country: "Japan", quality: Q2, subs: S_ASIAN },
  { id: "a-vinland", title: "Vinland Saga", kind: "anime", year: 2019, rating: 8.8, genres: ["Action", "Historical"], blurb: "A young Viking sworn to revenge learns the true weight of the sword he carries.", seasons: 2, episodes: [24, 24], country: "Japan", quality: Q2, subs: S_ASIAN },

  // ---------------- Asian Dramas ----------------
  { id: "d-cloy", title: "Crash Landing on You", kind: "drama", year: 2019, rating: 8.7, genres: ["Romance", "Comedy"], blurb: "A South Korean heiress paraglides into North Korea and is hidden by an army captain who falls for her.", seasons: 1, episodes: [16], country: "South Korea", quality: Q2, subs: S_ASIAN, trending: true },
  { id: "d-goblin", title: "Goblin", kind: "drama", year: 2016, rating: 8.6, genres: ["Fantasy", "Romance"], blurb: "An immortal general seeks a bride to end his cursed life, and finds an unlikely household instead.", seasons: 1, episodes: [16], country: "South Korea", quality: Q2, subs: S_ASIAN },
  { id: "d-vincenzo", title: "Vincenzo", kind: "drama", year: 2021, rating: 8.4, genres: ["Crime", "Comedy"], blurb: "A Korean-Italian mafia lawyer returns to Seoul and takes on a corrupt conglomerate his own way.", seasons: 1, episodes: [20], country: "South Korea", quality: Q2, subs: S_ASIAN },
  { id: "d-kingdom", title: "Kingdom", kind: "drama", year: 2019, rating: 8.4, genres: ["Horror", "Historical"], blurb: "A crown prince investigates a plague that turns the dead into monsters in Joseon-era Korea.", seasons: 2, episodes: [6, 6], country: "South Korea", quality: Q4, subs: S_ASIAN },
  { id: "d-alice", title: "Alice in Borderland", kind: "drama", year: 2020, rating: 8.0, genres: ["Thriller", "Sci-Fi"], blurb: "Gamers wake in an emptied Tokyo where survival depends on clearing deadly game arenas.", seasons: 3, episodes: [8, 8, 6], country: "Japan", quality: Q4, subs: S_ASIAN, fresh: true, trending: true },
  { id: "d-itaewon", title: "Itaewon Class", kind: "drama", year: 2020, rating: 8.3, genres: ["Drama"], blurb: "An ex-convict builds a tiny pub in Itaewon into a national brand while confronting the empire that ruined his family.", seasons: 1, episodes: [16], country: "South Korea", quality: Q2, subs: S_ASIAN },
  { id: "d-reply1988", title: "Reply 1988", kind: "drama", year: 2015, rating: 9.0, genres: ["Drama", "Romance"], blurb: "Five childhood friends and their families grow up together on the same alley in 1988 Seoul.", seasons: 1, episodes: [20], country: "South Korea", quality: ["1080p", "720p"], subs: S_ASIAN },
  { id: "d-hometown", title: "Hometown Cha-Cha-Cha", kind: "drama", year: 2021, rating: 8.4, genres: ["Romance", "Comedy"], blurb: "A dentist moves to a seaside village and keeps crossing paths with its charming handyman.", seasons: 1, episodes: [16], country: "South Korea", quality: Q2, subs: S_ASIAN },
  { id: "d-meteor", title: "Meteor Garden", kind: "drama", year: 2018, rating: 7.9, genres: ["Romance", "Drama"], blurb: "A determined student at an elite college stands up to the F4, a quartet of rich and untouchable seniors.", seasons: 1, episodes: [49], country: "China", quality: ["1080p", "720p"], subs: S_ASIAN },
  { id: "d-movetoheaven", title: "Move to Heaven", kind: "drama", year: 2021, rating: 8.5, genres: ["Drama"], blurb: "A young man with Asperger's and his ex-convict uncle run a trauma-cleaning service, honoring the stories of the departed.", seasons: 1, episodes: [10], country: "South Korea", quality: Q4, subs: S_ASIAN },
];

export const CHANNELS: Channel[] = [
  { id: "c-nova", name: "Nova Cinema HD", category: "Movies", viewers: "12.4k", blurb: "Curated feature films around the clock, from classics to festival picks." },
  { id: "c-metro", name: "Metro News 24", category: "News", viewers: "31.7k", blurb: "Rolling world news coverage with hourly headlines and live reports." },
  { id: "c-primesports", name: "Prime Sports Live", category: "Sports", viewers: "45.2k", blurb: "Football, cricket and courtside action with pre-game analysis." },
  { id: "c-animepulse", name: "Anime Pulse", category: "Anime", viewers: "8.9k", blurb: "Back-to-back anime marathons, from classics to current season hits." },
  { id: "c-dramabox", name: "DramaBox Asia", category: "Dramas", viewers: "6.3k", blurb: "K-drama and C-drama reruns with multi-language subtitles." },
  { id: "c-docuvista", name: "DocuVista", category: "Documentary", viewers: "3.1k", blurb: "Nature, science and history documentaries in stunning 4K." },
  { id: "c-musicwave", name: "Music Wave", category: "Music", viewers: "9.8k", blurb: "Non-stop concerts, music videos and vinyl-only sessions." },
  { id: "c-kidszone", name: "Kids Zone", category: "Kids", viewers: "5.5k", blurb: "Safe, ad-free cartoons and family programming all day." },
  { id: "c-techhorizon", name: "Tech Horizon", category: "Tech", viewers: "2.7k", blurb: "Gadget reviews, developer streams and AI deep dives." },
  { id: "c-foodlane", name: "Food Lane", category: "Food", viewers: "4.4k", blurb: "Street food trails, master chefs and late-night kitchen experiments." },
  { id: "c-retroreel", name: "Retro Reel", category: "Classics", viewers: "2.2k", blurb: "Golden-age cinema and cult favorites, remastered in HD." },
  { id: "c-nightcinema", name: "Night Cinema", category: "Movies", viewers: "7.6k", blurb: "Late-night screenings of thrillers, noir and cult horror." },
];

export const ALL_GENRES = Array.from(new Set(TITLES.flatMap((t) => t.genres))).sort();

export function findTitle(id: string): Title | undefined {
  return TITLES.find((t) => t.id === id);
}

export function searchTitles(q: string): Title[] {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return TITLES.filter(
    (t) =>
      t.title.toLowerCase().includes(s) ||
      t.genres.some((g) => g.toLowerCase().includes(s)) ||
      String(t.year).includes(s)
  );
}
