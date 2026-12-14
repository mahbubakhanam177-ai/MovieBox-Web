import type { Channel, Title } from "./types";

const Q2 = ["1080p", "720p", "480p"];
const S_EN = ["English"];

/* ------------------------------------------------------------------ *
 * EVERY title below carries a real, verified stream URL. The catalog
 * is limited to openly-licensed / free-to-distribute media:
 *   - NASA footage (public domain, images-assets.nasa.gov)
 *   - Public-domain films (Wikimedia Commons, video/webm)
 *   - Blender open movies (CC-BY) & W3C sample media
 *   - Public HLS test streams + NASA TV (live)
 * ------------------------------------------------------------------ */

const NASA_PD = "NASA — public domain";
const BLENDER_CC = "Blender Foundation — CC-BY";
const PD = "Public domain (Wikimedia Commons)";

export const TITLES: Title[] = [
  // ---------------- Movies & Docs ----------------
  {
    id: "m-apollo11", title: "Apollo 11: Restored Moonwalk", kind: "movie", year: 1969, rating: 8.9,
    genres: ["Documentary", "Space"], blurb: "The complete first Moonwalk, restored frame by frame by NASA engineers from the original slow-scan television tapes. Watch Armstrong's descent, the first steps and the flag deployment in the best quality that has ever existed.",
    runtime: "58m", quality: Q2, subs: S_EN, featured: true, trending: true,
    src: "https://images-assets.nasa.gov/video/KSC-20090716-MH-NAS01-0001-Apollo_11_Restored_Moonwalk-HM_795/KSC-20090716-MH-NAS01-0001-Apollo_11_Restored_Moonwalk-HM_795~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-juno", title: "NASA Science Live: Juno at Jupiter", kind: "movie", year: 2023, rating: 8.1,
    genres: ["Documentary", "Space"], blurb: "A full hour with the scientists behind NASA's Juno mission as the spacecraft makes its historic flybys of Jupiter's icy moons, live from the Jet Propulsion Laboratory.",
    runtime: "1h 0m", quality: Q2, subs: S_EN, trending: true,
    src: "https://images-assets.nasa.gov/video/GSFC_20230307_NSL_Juno_Ep54/GSFC_20230307_NSL_Juno_Ep54~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-roman", title: "Roman Space Telescope: Launch Readiness", kind: "movie", year: 2026, rating: 7.8,
    genres: ["Documentary", "Space"], blurb: "The L-30 press briefing from Goddard Space Flight Center — thirty days out from the launch of the Nancy Grace Roman Space Telescope, NASA's next great observatory.",
    runtime: "1h 2m", quality: Q2, subs: S_EN, fresh: true,
    src: "https://images-assets.nasa.gov/video/20260729_GSFC_Roman_L-30_Briefing/20260729_GSFC_Roman_L-30_Briefing~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-crss29", title: "Dragon CRS-29: Departure from the ISS", kind: "movie", year: 2023, rating: 7.9,
    genres: ["Documentary", "Space"], blurb: "Coverage of the SpaceX Dragon cargo ship departing the International Space Station at the end of Expedition 70, with capsule views and mission control commentary.",
    runtime: "43m", quality: Q2, subs: S_EN,
    src: "https://images-assets.nasa.gov/video/iss070m263552144_Expedition_70_SpaceX_Dragon_CRS-29_Cargo_Ship_Departs_International_Space_Station_231222/iss070m263552144_Expedition_70_SpaceX_Dragon_CRS-29_Cargo_Ship_Departs_International_Space_Station_231222~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-starliner", title: "Boeing Starliner: Uncrewed Departure", kind: "movie", year: 2024, rating: 7.6,
    genres: ["Documentary", "Space"], blurb: "NASA's uncrewed Boeing Crew Flight Test vehicle undocks from the International Space Station and begins its return journey — full departure coverage from Expedition 71.",
    runtime: "44m", quality: Q2, subs: S_EN, fresh: true,
    src: "https://images-assets.nasa.gov/video/iss071m262502144_NASA's_Boeing_Crew_Flight_Test_Undocking/iss071m262502144_NASA's_Boeing_Crew_Flight_Test_Undocking~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-osiris", title: "OSIRIS-REx: Asteroid Sample Pour", kind: "movie", year: 2024, rating: 8.0,
    genres: ["Documentary", "Space"], blurb: "Behind the glovebox: the moment curation teams at Johnson Space Center open the OSIRIS-REx canister and pour the first asteroid samples ever returned by a NASA mission.",
    runtime: "6m", quality: Q2, subs: S_EN, fresh: true, trending: true,
    src: "https://images-assets.nasa.gov/video/jsc2024m000060_OSIRIS-REx_Asteroid_Sample_Pour-MP4/jsc2024m000060_OSIRIS-REx_Asteroid_Sample_Pour-MP4~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-moonbase", title: "NASA Moon Base: Lunar Landers", kind: "movie", year: 2026, rating: 8.2,
    genres: ["Documentary", "Space"], blurb: "The August 2026 update on NASA's Artemis-era lunar surface plans: which landers are flying, how crews will live on the Moon, and what has changed since the last architecture review.",
    runtime: "10m", quality: Q2, subs: S_EN, featured: true, fresh: true, trending: true,
    src: "https://images-assets.nasa.gov/video/Moon_Base_Update-Lunar_Landers-Aug_2026/Moon_Base_Update-Lunar_Landers-Aug_2026~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-birds", title: "Bird Migrations from Orbit", kind: "movie", year: 2021, rating: 7.7,
    genres: ["Documentary", "Nature"], blurb: "Space station imagery traced across years reveals the great bird flyways of the planet from 400 km up — a quiet, beautiful study of migration seen from orbit.",
    runtime: "4m", quality: Q2, subs: S_EN,
    src: "https://images-assets.nasa.gov/video/jsc2021m000152_Space_Station_Images_Trace_Bird_Migrations-MP4/jsc2021m000152_Space_Station_Images_Trace_Bird_Migrations-MP4~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-curiosity", title: "Happy Birthday, Curiosity!", kind: "movie", year: 2013, rating: 7.5,
    genres: ["Documentary", "Space"], blurb: "One year on Mars with the Curiosity rover — the landing, the first drive and the discoveries that made an SUV-sized robot the most famous geologist on another world.",
    runtime: "2m", quality: Q2, subs: S_EN,
    src: "https://images-assets.nasa.gov/video/GSFC_20130805_HappyBirthday_m11331_Curiosity/GSFC_20130805_HappyBirthday_m11331_Curiosity~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-demo2", title: "Demo-2: Training in Crew Dragon", kind: "movie", year: 2019, rating: 7.4,
    genres: ["Documentary", "Space"], blurb: "Bob Behnken and Doug Hurley rehearse for the first crewed flight of SpaceX's Crew Dragon — suit-ups, simulations and the dashboard of a new era.",
    runtime: "2m", quality: Q2, subs: S_EN,
    src: "https://images-assets.nasa.gov/video/KSC-20190225-MH-SPX01-0001-SpaceX_Demo-2_Astronauts_Train_in_Crew_Dragon/KSC-20190225-MH-SPX01-0001-SpaceX_Demo-2_Astronauts_Train_in_Crew_Dragon~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-eclipse", title: "2024 Total Solar Eclipse: Through the Eyes of NASA", kind: "movie", year: 2024, rating: 7.9,
    genres: ["Documentary", "Nature"], blurb: "The official broadcast trailer for NASA's coverage of the April 2024 total solar eclipse across North America — the last one visible from the continental US until 2044.",
    runtime: "1m", quality: Q2, subs: S_EN, fresh: true,
    src: "https://images-assets.nasa.gov/video/14520_TSEBroadcastTrailer_YT/14520_TSEBroadcastTrailer_YT~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-parker", title: "Parker Solar Probe: Mission Trailer", kind: "movie", year: 2018, rating: 7.6,
    genres: ["Documentary", "Space"], blurb: "The mission trailer for humanity's first visit to a star — Parker Solar Probe dives closer to the Sun than any spacecraft before it, through atmosphere hotter than the surface itself.",
    runtime: "1m", quality: Q2, subs: S_EN,
    src: "https://images-assets.nasa.gov/video/GSFC_20180720_Parker_m12911_trailer.en_US/GSFC_20180720_Parker_m12911_trailer.en_US~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-x59", title: "X-59 QueSST: Two Years in 60 Seconds", kind: "movie", year: 2021, rating: 7.3,
    genres: ["Documentary", "Aviation"], blurb: "A time-lapse of NASA's X-59 Quiet SuperSonic Technology aircraft taking shape at Lockheed Martin Skunk Works — from bare spars to a supersonic jet built to hush the sonic boom.",
    runtime: "1m", quality: Q2, subs: S_EN,
    src: "https://images-assets.nasa.gov/video/NHQ20210803ARMD/NHQ20210803ARMD~medium.mp4",
    license: NASA_PD, source: "NASA",
  },
  {
    id: "m-tos", title: "Tears of Steel", kind: "movie", year: 2012, rating: 7.5,
    genres: ["Sci-Fi", "Short Film"], blurb: "The Blender Foundation's fourth open movie: in a future Amsterdam, a team of scientists and warriors must re-enact a lover's breakup to save the world from rampaging robots. Live action fused with open-source CG.",
    runtime: "12m", quality: ["HLS", "1080p", "720p"], subs: S_EN, featured: true, trending: true,
    src: "https://test-streams.mux.dev/tos_ismc/main.m3u8",
    license: BLENDER_CC, source: "Blender Foundation / Mux (HLS)",
  },

  // ---------------- Series ----------------
  {
    id: "t-dte", title: "Down to Earth", kind: "tv", year: 2020, rating: 8.3,
    genres: ["Documentary", "Space"], blurb: "Astronauts on the International Space Station show what Earth looks like from the only office with a window on the whole planet — photography, weather, cities and the thin blue line, episode by episode.",
    seasons: 1, episodes: [10],
    episodeSrcs: [
      "https://images-assets.nasa.gov/video/jsc2022m000117_Down_to_Earth_S2_E1_Changing_Your_Perspective-SOCIAL/jsc2022m000117_Down_to_Earth_S2_E1_Changing_Your_Perspective-SOCIAL~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000087-Down_to_Earth_A_Work_of_Art_1920x1080/jsc2020m000087-Down_to_Earth_A_Work_of_Art_1920x1080~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000068-Down_to_Earth-Black_Velvet_of_Space_1920x1080/jsc2020m000068-Down_to_Earth-Black_Velvet_of_Space_1920x1080~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000171_Down_to_Earth_The_Fragile_Earth-Social/jsc2020m000171_Down_to_Earth_The_Fragile_Earth-Social~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000172_Down_to_Earth_Unity_of_Space-Social/jsc2020m000172_Down_to_Earth_Unity_of_Space-Social~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000234_Down_to_Earth_Palace_in_the_Sky-SOCIAL/jsc2020m000234_Down_to_Earth_Palace_in_the_Sky-SOCIAL~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m001449_Down_to_Earth_To_the_Moon_and_Beyond-SOCIAL/jsc2020m001449_Down_to_Earth_To_the_Moon_and_Beyond-SOCIAL~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000213_Down_to_Earth_All_in_this_Together-Social/jsc2020m000213_Down_to_Earth_All_in_this_Together-Social~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000080_Down_to_Earth-Enjoy_the_View/jsc2020m000080_Down_to_Earth-Enjoy_the_View~medium.mp4",
      "https://images-assets.nasa.gov/video/jsc2020m000162_Down_to_Earth_Some_Place_Special_Social/jsc2020m000162_Down_to_Earth_Some_Place_Special_Social~medium.mp4",
    ],
    quality: Q2, subs: S_EN, featured: true, trending: true,
    license: NASA_PD, source: "NASA",
  },
  {
    id: "t-explorers", title: "NASA Explorers: Microgravity", kind: "tv", year: 2019, rating: 8.0,
    genres: ["Documentary", "Science"], blurb: "Season 4 of NASA's documentary series: the scientists who send their experiments to the ISS and what happens to crystals, flames and the human body when gravity lets go.",
    seasons: 1, episodes: [4],
    episodeSrcs: [
      "https://images-assets.nasa.gov/video/NASAExplorers-S4E2/NASAExplorers-S4E2~medium.mp4",
      "https://images-assets.nasa.gov/video/NASAExplorers-S4E5/NASAExplorers-S4E5~medium.mp4",
      "https://images-assets.nasa.gov/video/NASAExplorers-S4E6/NASAExplorers-S4E6~medium.mp4",
      "https://images-assets.nasa.gov/video/NASAExplorers-S4E7/NASAExplorers-S4E7~medium.mp4",
    ],
    quality: Q2, subs: S_EN, trending: true,
    license: NASA_PD, source: "NASA",
  },

  // ---------------- Animation ----------------
  {
    id: "a-bbb", title: "Big Buck Bunny", kind: "anime", year: 2008, rating: 8.0,
    genres: ["Animation", "Comedy"], blurb: "A gentle giant rabbit meets three cruel rodents and plots a beautifully animated revenge. The Peach open movie project — the film that proved open-source 3D animation could be world class.",
    runtime: "10m", quality: Q2, subs: S_EN, featured: true, trending: true,
    src: "https://media.w3.org/2010/05/bunny/movie.mp4",
    license: BLENDER_CC, source: "Blender Foundation / W3C mirror",
  },
  {
    id: "a-sintel", title: "Sintel — Official Trailer", kind: "anime", year: 2010, rating: 8.2,
    genres: ["Animation", "Fantasy"], blurb: "A lone warrior crosses a hostile world searching for the dragon she once raised. The Durian project's epic short — this is the official trailer; the full film is available free from Blender.",
    runtime: "1m", quality: Q2, subs: S_EN,
    src: "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4",
    license: BLENDER_CC, source: "Blender Foundation",
  },
  {
    id: "a-steamboat", title: "Steamboat Willie", kind: "anime", year: 1928, rating: 7.8,
    genres: ["Animation", "Classic"], blurb: "The 1928 cartoon that introduced Mickey Mouse — whistling at the wheel of a steamboat — now in the public domain and preserved by Wikimedia Commons.",
    runtime: "8m", quality: Q2, subs: S_EN, trending: true,
    src: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Steamboat_Willie_%281928%29_by_Walt_Disney.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "a-popeye", title: "Popeye Meets Sindbad the Sailor", kind: "anime", year: 1936, rating: 7.7,
    genres: ["Animation", "Classic"], blurb: "The two-reel Technicolor special: Sindbad kidnaps Olive, and Popeye lands on his island to settle it the hard way. Nominated for an Oscar and long in the public domain.",
    runtime: "16m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Popeye_The_Sailor_Meets_Sindbad_The_Sailor_%281936%29.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "a-gulliver", title: "Gulliver's Travels", kind: "anime", year: 1939, rating: 7.6,
    genres: ["Animation", "Adventure"], blurb: "The Fleischer Studios feature: shipwrecked Gulliver washes ashore in Lilliput, where two kingdoms war over a royal wedding song. The first feature-length animation from the studio behind Popeye and Superman.",
    runtime: "1h 16m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bb/Gulliver%27s_Travels_%281939%29.webm/Gulliver%27s_Travels_%281939%29.webm.480p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },

  // ---------------- World Cinema ----------------
  {
    id: "d-immigrant", title: "The Immigrant", kind: "drama", year: 1917, rating: 7.9,
    genres: ["Comedy", "Silent Era"], blurb: "Charlie Chaplin's Little Tramp crosses the Atlantic in steerage and stumbles into a restaurant with no money in his pockets. One of the twelve essential Chaplin shorts, restored on Commons.",
    runtime: "21m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8d/The_Immigrant_%281917%29.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-hgf", title: "His Girl Friday", kind: "drama", year: 1940, rating: 8.4,
    genres: ["Comedy", "Screwball"], blurb: "Howard Hawks' newspaper classic: an editor will do anything — delay executions, hire the wrong reporter, even remarry his ex-wife — to keep his star writer at the desk. Famous for overlapping dialogue spoken at machine-gun speed.",
    runtime: "1h 32m", quality: Q2, subs: S_EN, featured: true,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fb/His_Girl_Friday_%281940%29.webm/His_Girl_Friday_%281940%29.webm.480p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-notld", title: "Night of the Living Dead", kind: "drama", year: 1968, rating: 8.0,
    genres: ["Horror", "Cult"], blurb: "George A. Romero's landmark: seven strangers barricade a farmhouse while the recently dead rise across Pennsylvania. It invented the modern zombie film and entered the public domain through a famous copyright slip.",
    runtime: "1h 36m", quality: Q2, subs: S_EN, trending: true,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Night_of_the_Living_Dead_%281968%29.webm/Night_of_the_Living_Dead_%281968%29.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-nosferatu", title: "Nosferatu", kind: "drama", year: 1922, rating: 8.0,
    genres: ["Horror", "Silent Era"], blurb: "F. W. Murnau's unauthorized Dracula: Max Schreck's Count Orlok haunts a plague ship and casts the most famous shadow in cinema — until the sunrise erases him.",
    runtime: "1h 32m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/Nosferatu_%281922%29.webm/Nosferatu_%281922%29.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-plan9", title: "Plan 9 from Outer Space", kind: "drama", year: 1959, rating: 6.5,
    genres: ["Sci-Fi", "Cult"], blurb: "Ed Wood's masterpiece of ineptitude: aliens raise the dead to stop humanity from destroying the universe, and Bela Lugosi watches from a cape that never fits. Beloved as the most enjoyably bad film ever made.",
    runtime: "1h 18m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e8/Plan_9_from_Outer_Space_%281959_film%29.webm/Plan_9_from_Outer_Space_%281959_film%29.webm.480p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-potemkin", title: "Battleship Potemkin", kind: "drama", year: 1925, rating: 8.4,
    genres: ["Drama", "Silent Era"], blurb: "Sergei Eisenstein's Soviet landmark — the mutiny aboard the Potemkin and the Odessa Steps massacre — remains the purest demonstration of what film editing can do to an audience.",
    runtime: "1h 10m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2d/Battleship_Potemkin_%281925%29.webm/Battleship_Potemkin_%281925%29.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-general", title: "The General", kind: "drama", year: 1926, rating: 8.3,
    genres: ["Comedy", "Silent Era"], blurb: "Buster Keaton chases his stolen locomotive across enemy lines — deadpan, death-defying and precisely engineered. Failed at the box office; now ranked among the greatest films ever made.",
    runtime: "1h 15m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/The_General_%281926%29.webm/The_General_%281926%29.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-kid", title: "The Kid", kind: "drama", year: 1921, rating: 8.2,
    genres: ["Comedy", "Silent Era"], blurb: "Chaplin's first feature: the Tramp raises an abandoned child and fights the city to keep him. Six minutes of pure pathos in the famous rooftop scene — and Jackie Coogan stealing every other frame.",
    runtime: "1h 10m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/The_Kid_%281921%29.webm/The_Kid_%281921%29.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-sherlockjr", title: "Sherlock Jr.", kind: "drama", year: 1924, rating: 8.2,
    genres: ["Comedy", "Silent Era"], blurb: "A film projectionist dreams himself into the movies to solve a crime he didn't commit — Keaton's most inventive feature, with stunts that still look impossible a century later.",
    runtime: "44m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Sherlock_Jr._%281924%29.webm/Sherlock_Jr._%281924%29.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-johndoe", title: "Meet John Doe", kind: "drama", year: 1941, rating: 7.8,
    genres: ["Drama", "Classic"], blurb: "Frank Capra and Gary Cooper: a reporter invents 'John Doe', a hired nobody becomes a national movement, and a fascist publisher plans to ride the crowd to power. Capra's darkest populism.",
    runtime: "2h 3m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f4/Meet_John_Doe_%281941%29.webm/Meet_John_Doe_%281941%29.webm.360p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-detour", title: "Detour", kind: "drama", year: 1945, rating: 7.6,
    genres: ["Noir", "Classic"], blurb: "Edgar G. Ulmer shot this pitch-black hitchhiker noir in six days: a piano player takes another man's ride and watches fate tighten around him. The purest poverty-row noir — and one of the best.",
    runtime: "1h 8m", quality: Q2, subs: S_EN,
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b7/Detour_%281945%29_by_Edgar_G._Ulmer.webm/Detour_%281945%29_by_Edgar_G._Ulmer.webm.720p.vp9.webm",
    license: PD, source: "Wikimedia Commons",
  },
  {
    id: "d-charade", title: "Charade", kind: "drama", year: 1963, rating: 8.0,
    genres: ["Thriller", "Romance"], blurb: "Audrey Hepburn hunts her murdered husband's stolen fortune through Paris while Cary Grant changes his name every ten minutes. The wittiest Hitchcock film Hitchcock never made — and it's in the public domain.",
    runtime: "1h 53m", quality: Q2, subs: S_EN, fresh: true,
    src: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Charade_%281963%29.webm",
    license: PD, source: "Wikimedia Commons",
  },
];

export const CHANNELS: Channel[] = [
  { id: "c-unified", name: "Unified Live Stage", category: "Events", viewers: "2.9k", blurb: "A true 24/7 live broadcast from Unified Streaming — constant live-edge playback over HLS.", src: "https://demo.unified-streaming.com/k8s/live/stable/live.isml/.m3u8", trueLive: true },
  { id: "c-bunny24", name: "Bunny 24/7", category: "Movies", viewers: "6.4k", blurb: "Big Buck Bunny around the clock — the Peach open movie looping over adaptive HLS.", src: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" },
  { id: "c-tos24", name: "Steel Cinema Sci-Fi", category: "Sci-Fi", viewers: "4.1k", blurb: "Tears of Steel on rotation — live-action sci-fi fused with open-source visual effects.", src: "https://test-streams.mux.dev/tos_ismc/main.m3u8" },
  { id: "c-bipbopadv", name: "BipBop Advanced HD", category: "Tech", viewers: "1.8k", blurb: "Apple's advanced HLS reference stream with multi-bitrate ladders, subtitles and alternate audio.", src: "https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_ts/master.m3u8" },
  { id: "c-bipbop16", name: "BipBop 16x9", category: "Tech", viewers: "1.2k", blurb: "Apple's classic 16x9 HLS variant stream — the standard test signal for streaming engineers.", src: "https://devstreaming-cdn.apple.com/videos/streaming/examples/bipbop_16x9/bipbop_16x9_variant.m3u8" },
  { id: "c-cfbipbop", name: "Edge BipBop", category: "Tech", viewers: "0.9k", blurb: "The CloudFront-hosted bipbop advanced ladder — multi-audio HLS from a global CDN edge.", src: "https://d2zihajmogu5jn.cloudfront.net/bipbop-advanced/bipbop_16x9_variant.m3u8" },
  { id: "c-ptslab", name: "PTS Lab", category: "Tech", viewers: "0.7k", blurb: "Mux's presentation-timestamp lab stream — the stream engineers use to test HLS discontinuities.", src: "https://test-streams.mux.dev/pts_shift/master.m3u8" },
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
