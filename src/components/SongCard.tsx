"use client";
import { Song } from "@/src/types/song";
import Image from "next/image";
import { usePlayer } from "../context/PlayerContext";
import { useEffect } from "react";
import { Play } from "lucide-react";

interface songCardProps {
  song: Song;
  index: number;
}

export default function SongCard({ song, index }: songCardProps) {

  const { playSong, currentSong } = usePlayer();

  const isActive = currentSong?.id === song.id;

  return (
    <div
      onClick={() => playSong(song, index)}
      className={`
        group
        p-3
        rounded-lg
        transition
        cursor-pointer
        relative
        cursor-pointer ${isActive ? "bg-green-700" : "bg-zinc-800 hover:bg-zinc-700"}`}
    >
      <div className="relative w-full h-[160px]">
        <Image
          src={song.cover}
          alt={song.title}
          fill
          className="object-cover rounded-md"
        />

        {/* Floating Play Button */}
        <button
          className="
            absolute
            bottom-3
            right-3

            bg-green-500
            rounded-full

            p-3

            opacity-0
            group-hover:opacity-100

            translate-y-3
            group-hover:translate-y-0

            transition
            shadow-xl
          "
        >
          <Play
            fill="black"
            color="black"
            size={20}
          />
        </button>
      </div>

        <div className="mt-3">
          <h2 className="text-white font-semibold truncate">{song.title}</h2>
          <p className="text-zinc-400 text-sm truncate">{song.artist}</p>
        </div>
    </div>
  );
}
