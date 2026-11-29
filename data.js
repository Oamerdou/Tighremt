// EDIT HERE. Only add real, confirmed information.
// Image paths are relative to index.html, e.g. "assets/img/aghulid-cover.jpg".

const RELEASES = [
  { title: "AGHULID – ⴰⵖⵓⵍⵉⴷ", info: "Release", cover: "assets/img/hero.jpg.jpeg", spotify: "https://open.spotify.com/album/0W0H05SiGpN03c8xJx073M", youtube: "https://www.youtube.com/watch?v=WrpU19G8Hyw" },
  { title: "TAGHUFI", info: "EP", cover: "", spotify: "https://open.spotify.com/album/2QKWKxXg1phUfHKex4VDk4", youtube: "" },
  { title: "TABRAT", info: "Release", cover: "", spotify: "https://open.spotify.com/album/572Omk5K768ykBVvgCWdx3", youtube: "" },
  { title: "TAMAWAYT", info: "Release", cover: "", spotify: "https://open.spotify.com/album/5hPuRprCfcKuBx1LA540Oo", youtube: "" },
  { title: "DDU S TAWIL", info: "Release", cover: "", spotify: "https://open.spotify.com/album/44dj5WwtfUWn7Ajc40i3UB", youtube: "" }
];

// YouTube video ID = the 11 characters after v=
const VIDEOS = [
  { id: "rnEyVEUNl24", title: "Live performance" },
  { id: "WrpU19G8Hyw", title: "AGHULID" }
];

// { src: "assets/img/photo.jpg", alt: "Description" }
const GALLERY = [];

// { date: "2027-01-15", city: "Marrakesh", venue: "Venue", link: "https://..." }
// The Events section stays hidden while this is empty.
const EVENTS = [];

Object.assign(window, { RELEASES, VIDEOS, GALLERY, EVENTS });