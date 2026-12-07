export const siteMetadata = {
  siteUrl: "https://slunshine.com",
  title: "Ally | Любов, любов (Lyubov, Lyubov)",
  author: "Alexandrina Kushinchanova",
} as const;

const recordingUrl = "https://open.spotify.com/track/73YVINwJQCHx3N0Ub1TuAQ";
const listenUrl = recordingUrl.trim();

export const release = {
  title: "Любов, любов",
  transliteration: "Lyubov, Lyubov",
  listenUrl,
  musicVideoUrl: "https://www.youtube.com/watch?v=5sCjwZQQ17M",
  premiereAt: Date.parse("2026-12-06T12:00:00+02:00"),
  announcement: "Out 6 December at noon EET",
  video: "/release/lyubov-lyubov-teaser.mp4",
  originalPost: "https://www.instagram.com/p/DgNuhXFI76B/",
} as const;

export function isReleased() {
  return Boolean(release.listenUrl) && Date.now() >= release.premiereAt;
}

export const artistLinks = {
  youtube: "https://www.youtube.com/@AllyOfficialMusic",
  instagram: "https://www.instagram.com/slun_shine/",
  tiktok: "https://www.tiktok.com/@slun_shine",
  email: "mailto:allymusicbooking@gmail.com",
} as const;
