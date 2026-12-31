import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const sans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400"] });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `${profile.name} | ${profile.role.join(", ")}`;
const description = `${profile.headline.join(" ")} Case studies, experience and projects.`;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

// Runs before the first paint so the saved theme doesn't flash.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}
if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
