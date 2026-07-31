export interface SiteMetadata {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  siteName: string;
  siteUrl: string;
  ogDescription: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "spotify"
  | "email";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  href: string;
  ariaLabel: string;
  handle?: string;
  external: boolean;
}

export interface SectionCopy {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
}

export interface ReleaseItem {
  title: string;
  type: string;
  status: string;
  genre: string;
  description: string;
  releaseDate: string;
  teaserUrl?: string;
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  composer: string;
  venue: string;
}

export interface LessonOffering {
  id: "harp" | "piano" | "music-theory";
  title: string;
  description: string;
}

export interface LessonFeature {
  id: "all-levels" | "personalized-curriculum";
  text: string;
}

export interface PhotoReelItem {
  id: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
}

export const siteMetadata: SiteMetadata = {
  title: "Alexandrina 'Ally' Kushinchanova | Harpist & Singer",
  description:
    "Alexandrina 'Ally' Kushinchanova is a Bulgarian harpist, singer and teacher. Watch her play, ask about lessons, or get in touch about a project.",
  keywords: [
    "Alexandrina Kushinchanova",
    "The Harp Lady",
    "Bulgarian harpist",
    "harpist and singer",
    "singer songwriter",
    "harp lessons",
    "piano lessons",
  ],
  author: "Alexandrina 'Ally' Kushinchanova",
  siteName: "SlunShine",
  siteUrl: "https://slunshine.com",
  ogDescription:
    "Bulgarian harpist, singer and teacher. Classical roots; pop and jazz on the way.",
};

export const collaborateMetadata = {
  title: "For Producers & Co-writers | SlunShine",
  description:
    "A note from Alexandrina 'Ally' Kushinchanova for producers, co-writers and artists looking for harp or vocals.",
  keywords: [
    "harpist for hire",
    "session harpist",
    "session vocalist",
    "looking for producers",
    "co-writer",
  ],
} as const;

export const navigationItems: ReadonlyArray<NavItem> = [
  { href: "#home", label: "Home" },
  { href: "#music", label: "Music" },
  { href: "#about", label: "About" },
  { href: "#lessons", label: "Lessons" },
  { href: "/collaborate", label: "For producers" },
  { href: "#contact", label: "Contact" },
];

export const collaborateTeaserCopy = {
  id: "collaborate",
  title: "I’m making my first record",
  subtitle: "A note for producers and co-writers",
  description:
    "The songs sit somewhere between pop, R&B and jazz, with live harp and voice at the centre. I’m looking for people who want to shape them with me.",
  ctaLabel: "Read the note",
} as const;

export const socialLinks: Record<SocialPlatform, SocialLink> = {
  instagram: {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/slun_shine",
    ariaLabel: "Open Instagram profile",
    handle: "@slun_shine",
    external: true,
  },
  tiktok: {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@slun_shine",
    ariaLabel: "Open TikTok profile",
    handle: "@slun_shine",
    external: true,
  },
  youtube: {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@slunshine_harp",
    ariaLabel: "Open YouTube channel",
    handle: "@slunshine_harp",
    external: true,
  },
  spotify: {
    id: "spotify",
    label: "Spotify",
    href: "https://open.spotify.com/user/akartu113?si=e0ed233e08044e48",
    ariaLabel: "Open Spotify profile",
    external: true,
  },
  email: {
    id: "email",
    label: "Email",
    href: "mailto:okami4aj@gmail.com",
    ariaLabel: "Send an email to Alexandrina",
    handle: "okami4aj@gmail.com",
    external: false,
  },
};

export const footerCopy = {
  copyrightName: "Alexandrina Kushinchanova",
  creditPrefix: "Site by",
  creditName: "Strahil Peykov",
  creditHref: "https://strahil.dev/",
} as const;

export const heroCopy = {
  firstName: "Alexandrina",
  lastName: "Kushinchanova",
  role: "The Harp Lady",
  tagline:
    "Harpist, singer and teacher from Bulgaria. Classical roots; pop and jazz on the way.",
  announcement: "My first single, “Lubov, Lubov,” is on the way.",
  primaryCta: "Watch me play",
  studyCta: "Lessons",
  workCta: "Make music together",
} as const;

export const photoReelCopy = {
  title: "Photographs",
  description: "Onstage, backstage and everywhere the harp has travelled with me.",
} as const;

export const photoReelItems: ReadonlyArray<PhotoReelItem> = [
  {
    id: "band-pic",
    label: "With the band",
    imageSrc: "/images/band-pic.jpeg",
    imageAlt: "Alexandrina with band members",
  },
  {
    id: "festive-stage-performance",
    label: "Live",
    imageSrc: "/images/festive-stage-performance.jpeg",
    imageAlt: "Alexandrina performing on a festive stage",
  },
  {
    id: "harp-fancy-stage",
    label: "Onstage",
    imageSrc: "/images/harp-fancy-stage.jpeg",
    imageAlt: "Alexandrina with harp on stage",
  },
  {
    id: "piano-on-stage",
    label: "At the piano",
    imageSrc: "/images/piano-on-stage.jpeg",
    imageAlt: "Alexandrina playing piano on stage",
  },
  {
    id: "harp-sunset",
    label: "After sunset",
    imageSrc: "/images/harp-sunset.jpeg",
    imageAlt: "Alexandrina with harp at sunset",
  },
  {
    id: "mila-concert",
    label: "With Mila Robert",
    imageSrc: "/images/mila-concert.webp",
    imageAlt: "Alexandrina performing in concert with Mila Robert",
  },
  {
    id: "playing-harp-in-church",
    label: "In the church",
    imageSrc: "/images/playing-harp-in-church.jpeg",
    imageAlt: "Alexandrina playing harp in a church",
  },
  {
    id: "portrait-3",
    label: "Portrait",
    imageSrc: "/images/gallery/portrait-3.webp",
    imageAlt: "Alexandrina in an outdoor portrait",
  },
];

export const musicSectionCopy: SectionCopy = {
  id: "music",
  title: "Music",
  description: "A few performances, plus what I’m working on now.",
};

export const musicVideos: ReadonlyArray<VideoShowcaseItem> = [
  {
    id: "JfsKB1BtVeg",
    title: "La Source",
    composer: "Albert Zabel",
    venue: "Sofia, 2023",
  },
  {
    id: "taDWIhIGh0Q",
    title: "Concert Etude",
    composer: "F. Godefroid",
    venue: "Paris, 2019",
  },
  {
    id: "82YMLy-Nw68",
    title: "Introduction and Allegro",
    composer: "Maurice Ravel",
    venue: "Sofia, 2024",
  },
];

export const musicCurrentWorkCopy = {
  title: "Playing with Mila Robert",
  description:
    "I play piano and sing backing vocals in Mila Robert’s live band. Away from the stage, I’m recording songs of my own.",
  ctaLabel: "Find me online",
  imageAlt: "Alexandrina playing keyboards on stage with Mila Robert",
} as const;

export const musicReleasesCopy = {
  title: "On my desk",
  description: "These are still being made. I’ll share dates when they’re real.",
} as const;

export const musicReleases: ReadonlyArray<ReleaseItem> = [
  {
    title: "Lubov, Lubov",
    type: "Single",
    status: "In progress",
    genre: "R&B / indie pop",
    description: "My first single. Written and recorded this year.",
    releaseDate: "Date to come",
  },
  {
    title: "First EP",
    type: "EP",
    status: "Early stages",
    genre: "Songs in progress",
    description: "A small set of original songs built around harp and voice.",
    releaseDate: "No date yet",
  },
];

export const aboutSectionCopy: SectionCopy = {
  id: "about",
  title: "About me",
};

export const aboutStoryParagraphs: ReadonlyArray<string> = [
  "I started playing harp when I was ten. The classical training stayed with me; it’s the foundation beneath everything else I do.",
  "Now I split my time between performing, teaching and writing. I’m happiest moving between a concert piece, a piano part for Mila Robert, and a new song that still needs figuring out.",
];

export const aboutCurrentItems: ReadonlyArray<string> = [
  "playing live with Mila Robert",
  "teaching harp, piano and music theory",
  "finishing “Lubov, Lubov” and writing what comes next",
];

export const lessonsSectionCopy: SectionCopy = {
  id: "lessons",
  title: "Lessons",
  description:
    "I teach harp, piano and music theory. Beginners are welcome, as are students preparing for auditions or conservatory.",
};

export const lessonOfferings: ReadonlyArray<LessonOffering> = [
  {
    id: "harp",
    title: "Harp",
    description: "Technique, reading, repertoire and performance preparation.",
  },
  {
    id: "piano",
    title: "Piano",
    description: "Classical foundations alongside the music you want to play.",
  },
  {
    id: "music-theory",
    title: "Music theory",
    description: "Reading, harmony and ear training, explained plainly.",
  },
];

export const lessonFeatures: ReadonlyArray<LessonFeature> = [
  { id: "all-levels", text: "All ages and levels" },
  { id: "personalized-curriculum", text: "Lessons built around your pace and goals" },
];

export const lessonCardCopy = {
  title: "How I teach",
  description:
    "I care about good technique, but I also want lessons to feel useful and enjoyable. We’ll work carefully, ask questions and keep the music in the room.",
  ctaPrompt: "Tell me what you’re learning and where you’d like to get.",
  ctaLabel: "Ask about lessons",
} as const;

export const contactSectionCopy: SectionCopy = {
  id: "contact",
  title: "Get in touch",
  description: "Lessons, bookings and music projects are all welcome.",
};

export const contactCopy = {
  instagramCta: "See what I’m playing",
  emailCta: "Write to me",
  responseNote: "Email is the quickest way to reach me.",
} as const;

export const collaborateCopy = {
  eyebrow: "For producers and co-writers",
  title: "A note from Ally",
  intro:
    "I’m a Bulgarian harpist and singer with a classical background. Right now I’m playing with Mila Robert and recording my first single, “Lubov, Lubov.” I have more songs taking shape, and I’d like to meet producers and writers who hear something in them.",
  bringTitle: "What I can add to a track",
  bring: [
    "Live harp, from spare textures to full arrangements",
    "Lead and backing vocals in Bulgarian and English",
    "Piano, harmony and a classical arranger’s ear",
    "Careful preparation and a straightforward way of working",
  ],
  lookingForTitle: "Who I’d like to meet",
  lookingFor: [
    "Producers working in pop, R&B or indie music",
    "Co-writers and topliners",
    "Artists who need harp or vocals on a track",
  ],
  watchTitle: "A few performances",
  watchNote:
    "These are classical performances. For my current pop work, find Mila Robert on Spotify and YouTube.",
  ctaTitle: "If this sounds useful, write to me.",
  ctaLabel: "Send an email",
} as const;
