// EDIT HERE. Only add real, confirmed information.
// Use image paths relative to index.html, for example: "assets/img/aghulid-cover.jpg".
const SPOTIFY_ARTIST = "https://open.spotify.com/intl-fr/artist/7na01G0F47gD0UAtNdnErH";
const YOUTUBE_CHANNEL = "https://www.youtube.com/@tighremtoffciel6692";

const RELEASES = [
  { title: "AGHULID – ⴰⵖⵓⵍⵉⴷ", info: "Release", cover: "assets/img/hero.jpg.jpeg", spotify: "https://open.spotify.com/album/0W0H05SiGpN03c8xJx073M", youtube: "https://www.youtube.com/watch?v=WrpU19G8Hyw&list=RDWrpU19G8Hyw&start_radio=1"},
  { title: "TAGHUFI", info: "EP", cover: "", spotify: "https://open.spotify.com/album/2QKWKxXg1phUfHKex4VDk4", youtube: "" },
  { title: "TABRAT", info: "Release", cover: "", spotify: "https://open.spotify.com/album/572Omk5K768ykBVvgCWdx3", youtube: "" },
  { title: "TAMAWAYT", info: "Release", cover: "", spotify: "https://open.spotify.com/album/5hPuRprCfcKuBx1LA540Oo", youtube: "" },
  { title: "DDU S TAWIL", info: "Release", cover: "", spotify: "https://open.spotify.com/album/44dj5WwtfUWn7Ajc40i3UB", youtube: "" }
];

// Add the YouTube video ID (the part after v=) and its title.
// Example: { id: "dQw4w9WgXcQ", title: "Live performance" }
const VIDEOS = [{ id: "rnEyVEUNl24", title: "Live performance" },
  { id: "WrpU19G8Hyw", title: "DDU S TAWIL" }
];

// Add gallery photos: { src: "assets/img/photo.jpg", alt: "Description" }
const GALLERY = [];

// Add confirmed events: { date: "2027-01-15", city: "Marrakesh", venue: "Venue", link: "https://..." }
// The events section stays hidden while this array is empty.
const EVENTS = [];

// Expose data for the website scripts.
window.RELEASES = RELEASES;
window.VIDEOS = VIDEOS;
window.GALLERY = GALLERY;
window.EVENTS = EVENTS;
