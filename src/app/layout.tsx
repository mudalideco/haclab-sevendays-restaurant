import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { GrainOverlay } from "@/components/primitives/GrainOverlay";
import { CursorFollower } from "@/components/primitives/CursorFollower";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Seven Days Restaurant | Cuisine Internationale et Togolaise à Lomé",
  description: "Sept jours de saveurs, sept jours de bonheur. Découvrez notre cuisine internationale et togolaise traditionnelle à Lomé, ouverte 7 jours sur 7.",
  keywords: ["restaurant Lomé", "cuisine togolaise", "restaurant international", "Seven Days", "food Togo"],
  openGraph: {
    title: "Seven Days Restaurant | Lomé, Togo",
    description: "Cuisine internationale et togolaise traditionnelle - Ouvert 7 jours sur 7",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <SmoothScrollProvider />
        <GrainOverlay />
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}