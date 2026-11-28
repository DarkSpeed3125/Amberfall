
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Last Harvest of Amberfall",
    template: "%s | The Last Harvest of Amberfall",
  },
  description:
    "An enchanting fantasy adventure filled with unexpected twists, curious characters, dangerous quests, and twenty possible endings. Will you save Amberfall, or leave its fate to chance?",
  applicationName: "The Last Harvest of Amberfall",
  keywords: [
    "The Last Harvest of Amberfall",
    "Fantasy Adventure",
    "Interactive Story",
    "Roleplaying Game",
    "Choose Your Own Adventure",
  ],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  themeColor: "#241333",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
