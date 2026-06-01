import type { Metadata } from "next";
import "./globals.css";
import { PlayerProvider } from "@/src/context/PlayerContext";


export const metadata: Metadata = {
  title: "Spotify Clone",
  description: "Music Player App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PlayerProvider>
          {children}
        </PlayerProvider>
      </body>
    </html>
  );
}
