import { Syne, Space_Grotesk } from "next/font/google";
import UltraEffects from "../components/UltraEffects";
import ScrollIndicator from "../components/ScrollIndicator";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-text"
});

export const metadata = {
  title: "DEVERX | Sound Direction Portfolio",
  description: "Премиальное портфолио DEVERX: саунд-дизайн, sound direction и авторские видео/аудио-плееры.",
  openGraph: {
    title: "DEVERX | Sound Direction Portfolio",
    description: "Premium DEVERX portfolio with custom video/audio players and cinematic sound case studies.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "DEVERX | Sound Direction Portfolio",
    description: "Premium DEVERX portfolio with custom video/audio players and cinematic sound case studies."
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${syne.variable} ${spaceGrotesk.variable}`}>
        {children}
        <ScrollIndicator />
        <UltraEffects />
      </body>
    </html>
  );
}
