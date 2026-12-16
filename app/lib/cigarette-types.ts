export interface CigaretteConfig {
  id: string;
  name: string;
  tagline: string;
  paperColor: number;
  paperShadeColor: number;
  filterColor: number;
  filterBandColor: number;
  filterLength: number;
  ashColor: number;
  emberColor: number;
  glowColor: number;
  thickness: number; // multiplier on default
  packColors: { bg: string; accent: string; text: string; border: string };
}

export const CIGARETTE_TYPES: CigaretteConfig[] = [
  {
    id: "classic",
    name: "Classic Gold",
    tagline: "Full-bodied smooth",
    paperColor: 0xfffcf2,
    paperShadeColor: 0xb9b5ad,
    filterColor: 0xb9783d,
    filterBandColor: 0xc59a64,
    filterLength: 0.255,
    ashColor: 0x77736b,
    emberColor: 0xf24a1d,
    glowColor: 0xff4a16,
    thickness: 1,
    packColors: { bg: "#8B0000", accent: "#DAA520", text: "#fff", border: "#DAA520" },
  },
  {
    id: "menthol",
    name: "Arctic Menthol",
    tagline: "Cool mint breeze",
    paperColor: 0xf5faf5,
    paperShadeColor: 0x9db5a3,
    filterColor: 0x3a8a5c,
    filterBandColor: 0x5aaa7c,
    filterLength: 0.255,
    ashColor: 0x6b7770,
    emberColor: 0xe85a1b,
    glowColor: 0xff5a26,
    thickness: 1,
    packColors: { bg: "#0a4a2e", accent: "#4aeaa0", text: "#e0fff0", border: "#4aeaa0" },
  },
  {
    id: "slim",
    name: "Velvet Slim",
    tagline: "Elegant & refined",
    paperColor: 0xfff8f0,
    paperShadeColor: 0xc5bfb5,
    filterColor: 0xf0e8d8,
    filterBandColor: 0xd4c8b0,
    filterLength: 0.3,
    ashColor: 0x888480,
    emberColor: 0xf05020,
    glowColor: 0xff5520,
    thickness: 0.72,
    packColors: { bg: "#1a1028", accent: "#c8a0e8", text: "#f0e8ff", border: "#c8a0e8" },
  },
  {
    id: "dark",
    name: "Midnight Black",
    tagline: "Bold & intense",
    paperColor: 0x2a2a2a,
    paperShadeColor: 0x1a1a1a,
    filterColor: 0x8a7030,
    filterBandColor: 0xb09848,
    filterLength: 0.255,
    ashColor: 0x555555,
    emberColor: 0xff3a0a,
    glowColor: 0xff4010,
    thickness: 1.05,
    packColors: { bg: "#0a0a0a", accent: "#c8a040", text: "#f0e8d0", border: "#c8a040" },
  },
  {
    id: "unfiltered",
    name: "Raw Unfiltered",
    tagline: "Nothing between you and the smoke",
    paperColor: 0xfff5e6,
    paperShadeColor: 0xc0b8a8,
    filterColor: 0xfff5e6,
    filterBandColor: 0xe8dcc8,
    filterLength: 0.0,
    ashColor: 0x706a60,
    emberColor: 0xf55a20,
    glowColor: 0xff6030,
    thickness: 1.1,
    packColors: { bg: "#4a2810", accent: "#e8c080", text: "#fff5e0", border: "#c8a060" },
  },
  {
    id: "cigar",
    name: "Cuban Cigar",
    tagline: "Thick smoke, big presence",
    paperColor: 0x5a3a1a,
    paperShadeColor: 0x3a2210,
    filterColor: 0x5a3a1a,
    filterBandColor: 0x8a6a3a,
    filterLength: 0.0,
    ashColor: 0x888480,
    emberColor: 0xe84a10,
    glowColor: 0xff5520,
    thickness: 1.6,
    packColors: { bg: "#2a1808", accent: "#c8963a", text: "#f5e8d0", border: "#a07830" },
  },
];

export function getCigaretteConfig(id: string): CigaretteConfig {
  return CIGARETTE_TYPES.find((c) => c.id === id) ?? CIGARETTE_TYPES[0];
}
