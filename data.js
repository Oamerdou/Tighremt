// Data for the website (source press kit 2026).

const SPOTIFY_ARTIST = "https://open.spotify.com/intl-fr/artist/7na01G0F47gD0UAtNdnErH";
const YOUTUBE_CHANNEL = "https://www.youtube.com/@tighremtoffciel6692";

const RELEASES = [
  { title: "AGHULID – ⴰⵖⵓⵍⵉⴷ", info: "EP · 2025", cover: "assets/img/cover-aghulid.webp", spotify: "https://open.spotify.com/album/0W0H05SiGpN03c8xJx073M", apple_music: "https://music.apple.com/us/song/aghulid/1713424890"},
  { title: "TAGHUFI", info: "EP · 2020", cover: "assets/img/cover-taghufi.webp", spotify: "https://open.spotify.com/album/2QKWKxXg1phUfHKex4VDk4", apple_music: "https://music.apple.com/us/album/taghufi-ep/1616959096" },
  { title: "TABRAT", info: "Single · from Lmilid", cover: "assets/img/cover-tabrat.webp", spotify: "https://open.spotify.com/album/572Omk5K768ykBVvgCWdx3", apple_music: "https://music.apple.com/us/album/tabrat-single/1671031884" },
  { title: "TAMAWAYT", info: "Single · from Lmilid", cover: "assets/img/cover-tamawayt.webp", spotify: "https://open.spotify.com/album/5hPuRprCfcKuBx1LA540Oo", apple_music: "https://music.apple.com/us/album/tamawayt-single/1825260671" },
  { title: "DDU S TAWIL", info: "Cover · Amnay", cover: "assets/img/cover-Du-sTawil.webp", spotify: "https://open.spotify.com/album/44dj5WwtfUWn7Ajc40i3UB", apple_music: "https://music.apple.com/us/album/ddu-s-tawil-single/6770312352" }
];

// The EPs with track lists (source: press kit 2026)
const EPS = [
  { title: "TAGHUFI", meta: "2020 · 1st EP", cover: "assets/img/cover-taghufi.webp",
    text: "The band's first EP, made of six original songs. It reflects the musical universe of Tighremt, between Amazigh identity, traditions and contemporary sounds.",
    tracks: ["Taghufi n Tmazirt", "Wannagh ira wul", "Ayd yufn iwaliwn", "Ur yad", "La vie n’est pas facile", "Tamunt"],
    link: "https://open.spotify.com/album/2QKWKxXg1phUfHKex4VDk4" },
  { title: "LMILID", meta: "2023 · 2nd EP", cover: "assets/img/cover-lmilid.webp",
    text: "The second EP, four original songs that continue the exploration of the band's musical universe and its Amazigh roots.",
    tracks: ["Tabrat", "Imazighen", "Wayih wayih", "Tamawayt"],
    link: "https://open.spotify.com/intl-fr/artist/7na01G0F47gD0UAtNdnErH" },
  { title: "AGHULID", meta: "2025 · 3rd EP", cover: "assets/img/cover-aghulid.webp",
    text: "The third EP, four original songs that extend the evolution of the band's musical and artistic universe.",
    tracks: ["Asid", "Maysllane", "Tazdrat", "Aghulid"],
    link: "https://open.spotify.com/album/0W0H05SiGpN03c8xJx073M" }
];

// Music videos and covers (Nositid g  press kit 2026)

const CLIPS = [
  { year: "2020", title: "TAGHUFI N TMAZIRT", credits: "With Fatim Zehra Bermaki and Ayoub Ait Ameur. Production: Studio K-M." },
  { year: "2024", title: "TABRAT", credits: "From the EP Lmilid." },
  { year: "2026", title: "TAMAWAYT", credits: "Directed by Said Ait Chattou. Production: Tighremt Band. Music: Studio KM." }
];
const COVERS = [
  { title: "DDU S TTAWIL", credits: "Cover of the artist Amnay." },
  { title: "MAYSLLANE", credits: "Cover of the artist Samrose." }
];

// YouTube video and its titles
const VIDEOS = [
  { id: "do6DPk8ZVYg", title: "Tighrmet Live Full preformence Sahara Records" },
  { id: "rnEyVEUNl24", title: "Live performance" },
  { id: "WrpU19G8Hyw", title: "DDU S TAWIL" },
  { id: "GTN1dlWRo1w", title: "TAMAWAYT" },
  { id: "WBG7HaJCDMc", title: "AGHULID" },
  { id: "y7QGKXPTQdI", title: "TABRAT" },
  { id: "ZPs83eNQKtU", title: "TAGHUFI N TMAZIRT" },
  { id: "8iO2CLh06mU", title: "Wana Agh-Ira Wul" }
];

// Band members (source: press kit 2026)
const MEMBERS = [
  { name: "Ayoub AIT AMEUR", role: "Vocals", photo: "assets/img/member-ayoub.webp" },
  { name: "Soulimane OURRADI", role: "Cajon", photo: "assets/img/member-ourradi.webp" },
  { name: "Said ER-RAHALI", role: "Keyboards", photo: "assets/img/member-said.webp" },
  { name: "Mohamed SKORI", role: "Drums", photo: "assets/img/member-skori.webp" },
  { name: "Yassine NAIT JEBBOR", role: "Lead guitar", photo: "assets/img/member-yassine.webp" },
  { name: "Abdennabi OULADHAM", role: "Bass guitar", photo: "assets/img/member-abdennabi.webp" },
  { name: "Hicham OUDANI", role: "Drums", photo: "assets/img/member-oudani.webp" },
];

// Selected concerts (source: press kit 2026)
const CONCERTS = [
  { year: "2026", shows: [
    { name: "Tighremt Festival, 3rd edition", place: "Kelaat M’Gouna" },
    { name: "Forum Tizouit", place: "Kelaat M’Gouna" },
    { name: "Amazigh New Year celebration", place: "Tinghir" } ] },
  { year: "2025", shows: [
    { name: "“Aseggas Amazigh” music tour", place: "Kelaat M’Gouna · Boumalne Dadès · Iknouen · Tinghir · Assoul" } ] },
  { year: "2024", shows: [
    { name: "International Festival of Immigration", place: "Ouarzazate" },
    { name: "Festival of Roses", place: "Kelaat M’Gouna" },
    { name: "Saffron Saghro Festival", place: "Iknouen" },
    { name: "Aït Ouzzine Festival for Immigration", place: "Zagora" },
    { name: "“Passerelle entre cultures” Festival", place: "Kelaat M’Gouna" } ] },
  { year: "2023", shows: [
    { name: "Aït Ouarir Festival", place: "Marrakech" },
    { name: "Festival for Immigration", place: "Zagora" } ] },
  { year: "2019", shows: [
    { name: "“Taghufi” tour (France)", place: "Paris · Nantes · Rennes · Saint-Malo" },
    { name: "Igrar Festival", place: "Ouarzazate" },
    { name: "Dadès Oasis Forum", place: "Tinghir" } ] },
  { year: "2018", shows: [
    { name: "Summer Festival", place: "Fnideq" },
    { name: "Timlssa Festival", place: "Boumalne Dadès" } ] }
];

// gallery photos
const GALLERY = [
  { src: "assets/img/groupe-tighremt.webp", alt: "Groupe Tighremt" },
  { src: "assets/img/band-portrait.webp", alt: "The six members of Tighremt among the Taferdout Kelaat M’Gouna" },
  { src: "assets/img/member-ayoub.webp", alt: "Ayoub AIT AMEUR singing on stage" },
  { src: "assets/img/member-yassine.webp", alt: "Yassine NAIT JEBBOR on lead guitar" },
  { src: "assets/img/cover-tabrat.webp", alt: "Artwork for the single Tabrat" },
  { src: "assets/img/member-abdennabi.webp", alt: "Abdennabi OULADHAM on bass guitar" },
  { src: "assets/img/member-said.webp", alt: "Said ER-RAHALI on keyboards" },
  { src: "assets/img/member-skori.webp", alt: "Mohamed SKORI on drums" },
  { src: "assets/img/member-ourradi.webp", alt: "Soulimane OURRADI on Cajon" },
  { src: "assets/img/member-oudani.webp", alt: "Hicham OUDANI on stage" },
  { src: "assets/img/tighremt-on-stage.webp", alt: "Tighremt performing on Roses festival stage" },
  { src: "assets/img/tighremt-on-stage-1.webp", alt: "Tighremt performing on Roses festival stage" },
  { src: "assets/img/tamazight-tv.webp", alt: "Tighremt performing on Tamazight TV" },
  { src: "assets/img/tighremt-Radio.webp", alt: "Tighremt performing on Tighremt Radio" }
];

const EVENTS = [{
  date: "STAY TUNED FOR 2027",
  city: "",
  venue: "",
  note: "",
  link: ""
}];

// Igak niigh expose data for the website scripts

window.RELEASES = RELEASES;
window.EPS = EPS;
window.CLIPS = CLIPS;
window.COVERS = COVERS;
window.VIDEOS = VIDEOS;
window.MEMBERS = MEMBERS;
window.CONCERTS = CONCERTS;
window.GALLERY = GALLERY;
window.EVENTS = EVENTS;
