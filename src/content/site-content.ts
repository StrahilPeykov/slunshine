export const siteMetadata = {
  siteUrl: "https://slunshine.com",
  title: "Ally | Любов, любов (Lyubov, Lyubov)",
  author: "Alexandrina Kushinchanova",
} as const;

// Paste the public song link here on release day. An empty value keeps the teaser.
const recordingUrl = "";
const listenUrl = recordingUrl.trim();

export const release = {
  title: "Любов, любов",
  transliteration: "Lyubov, Lyubov",
  listenUrl,
  timing: listenUrl ? "Out now" : "Out 6 December at noon EET",
  video: "/release/lyubov-lyubov-teaser.mp4",
  originalPost: "https://www.instagram.com/p/DgNuhXFI76B/",
} as const;

export const artistLinks = {
  youtube: "https://www.youtube.com/@AllyOfficialMusic",
  instagram: "https://www.instagram.com/slun_shine/",
  tiktok: "https://www.tiktok.com/@slun_shine",
  email: "mailto:allymusicbooking@gmail.com",
} as const;
