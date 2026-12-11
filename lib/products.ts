import { careNoteConfig, elevenwardConfig, footballEraConfig, noctaraConfig } from "./siteConfig";

export type Product = {
  slug: string;
  name: string;
  category: "Games" | "Apps";
  tagline: string;
  description: string;
  platform: string;
  status: string;
  accent: string;
  art: "football" | "elevenward" | "noctara" | "basketball" | "baseball" | "sprout" | "carenote" | "mathwars";
  icon: string;
  screenshot?: string;
  /** Public App Store listing, only for products that are live there. */
  appStoreUrl?: string;
};

/** Public portfolio only. Availability is separate from a project's build state. */
export const products: readonly Product[] = [
  { slug: "noctara", name: "Noctara", category: "Apps", tagline: "Better nights. Clearer days.", description: "Sleep, recovery, and a calmer bedtime routine. Make sense of your rest with Apple Health and plan the night ahead.", platform: "iPhone · Apple Watch", status: "On the App Store", accent: "#bbb2f0", art: "noctara", icon: "/portfolio/noctara-icon.webp", screenshot: "/portfolio/noctara-screen.webp", appStoreUrl: noctaraConfig.appStoreUrl },
  { slug: "football-era", name: "Football Era", category: "Games", tagline: "Your career. Your legacy.", description: "An American football career, one week at a time. Earn your place, negotiate your future, and build a legacy beyond the field.", platform: "iPhone", status: "On the App Store", accent: "#bcd5ee", art: "football", icon: "/portfolio/football-icon.webp", screenshot: "/portfolio/football-screen.webp", appStoreUrl: footballEraConfig.appStoreUrl },
  { slug: "elevenward", name: "Elevenward", category: "Games", tagline: "One player. A world of football.", description: "Real-time 3D football matches. Create your player, decide the big moments, and build a career that ends in the Hall of Fame, or run your own club.", platform: "iPhone · iPad", status: "On the App Store", accent: "#cbd1c8", art: "elevenward", icon: "/portfolio/elevenward-icon.webp", appStoreUrl: elevenwardConfig.appStoreUrl },
  { slug: "basketball-era", name: "Basketball Era", category: "Games", tagline: "Make your minutes matter.", description: "Build a basketball career through full seasons, training, contracts, and playoff runs. Every week moves your story forward.", platform: "iPhone · iPad", status: "In development", accent: "#edbea2", art: "basketball", icon: "/portfolio/basketball-icon.webp", screenshot: "/portfolio/basketball-screen.webp" },
  { slug: "sprout-to-stars", name: "Sprout to Stars", category: "Games", tagline: "A little farm. A bigger universe.", description: "A cozy incremental farm where crops, crews, and curious discoveries turn a small growing operation into something much bigger.", platform: "iPhone · iPad", status: "In development", accent: "#c9dfb7", art: "sprout", icon: "/portfolio/sprout-icon.webp", screenshot: "/portfolio/sprout-screen.webp" },
  { slug: "carenote-cna", name: "CareNote CNA", category: "Apps", tagline: "More care. Less paperwork.", description: "Structured shift notes for caregivers. Capture observations, review suggestions, and keep the final say on every saved note.", platform: "iPhone", status: "On the App Store", accent: "#bfe1e8", art: "carenote", icon: "/portfolio/carenote-icon.webp", appStoreUrl: careNoteConfig.appStoreUrl },
  { slug: "baseball-era", name: "Baseball Era", category: "Games", tagline: "From rookie to the record books.", description: "A baseball career from the minors to the majors. Step up to the plate, develop your skills, and chase a place in the record books.", platform: "iPhone · iPad", status: "In development", accent: "#ded3b6", art: "baseball", icon: "/portfolio/baseball-icon.webp", screenshot: "/portfolio/baseball-screen.webp" },
  { slug: "math-wars", name: "Math Wars", category: "Games", tagline: "Aim with math. Win with curves.", description: "A turn-based battle where every shot is an equation. Type y = f(x) and bend your shot around walls, through cover, and onto your rivals.", platform: "iPhone · iPad", status: "In development", accent: "#c3bdf2", art: "mathwars", icon: "/portfolio/math-wars-icon.webp", screenshot: "/portfolio/math-wars-screen.webp" },
];

export function getProduct(slug: string): Product {
  const product = products.find((entry) => entry.slug === slug);
  if (!product) throw new Error(`Unknown portfolio product: ${slug}`);
  return product;
}
