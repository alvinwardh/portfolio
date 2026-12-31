import type { Details } from "./case-studies";

// A project without `details` shows as "In progress" and opens nothing.
// Add `details` when it is done, and its card opens a popup.
export type Project = { title: string; body: string; details?: Details };

export const projects: Project[] = [
  { title: "AI automation workflows", body: "Workflows that hand multi-step work to AI." },
  { title: "Social media analytics by hashtag", body: "A dashboard that analyses social media activity around a hashtag." },
  { title: "Creative video generation", body: "Turns UGC campaign results into videos that brands can use as marketing assets." },
];
