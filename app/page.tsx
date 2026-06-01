"use client";
import MusicPlayer from "@/src/components/MusicPlayer";
import Sidebar from "@/src/components/Sidebar";
import SongCard from "@/src/components/SongCard";
import Topbar from "@/src/components/Topbar";
import { usePlayer } from "@/src/context/PlayerContext";
import { Song } from "@/src/types/song";
import { useEffect, useState } from "react";

export default function Home() {
  const [songs, setSongsData] = useState<Song[]>([]);

  const { setSongs } = usePlayer();

  useEffect(() => {
    fetch("/api/songs")
      .then((res) => res.json())
      .then((data) => {
        setSongsData(data);
        setSongs(data);
      });
  }, []);

  return (
  <div className="h-screen bg-black flex flex-col">

    <div className="flex flex-1 overflow-hidden">

      <Sidebar />

      {/* Main Section */}
      <main
        className="
          flex-1
          bg-zinc-900
          text-white

          flex
          flex-col

          overflow-hidden
        "
      >
        <Topbar />

        {/* Scrollable Content */}
        <div
          className="
            flex-1

            overflow-y-auto

            p-5
          "
        >
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-5

              gap-6
            "
          >
            {songs.map((song, index) => (
              <SongCard
                key={song.id}
                song={song}
                index={index}
              />
            ))}
          </div>
        </div>
      </main>
    </div>

    <MusicPlayer />
  </div>
);
}
