"use client";

import {
  SkipBack,
  SkipForward,
  Play,
  Pause,
  Volume2,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";


function formatTime(time: number) {
  if (!time) return "0:00";

  const minutes = Math.floor(time / 60);

  const seconds = Math.floor(time % 60);

  return `${minutes}:${
    seconds < 10 ? "0" : ""
  }${seconds}`;
}

export default function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    currentTime,
    duration,
    seekSong,
    volume,
    changeVolume,
    nextSong,
    previousSong,
  } = usePlayer();

  return (
    <div
      className="
        h-[78px]
        bg-zinc-900
        border-t
        border-zinc-800
        text-white

        relative

        flex
        items-center

        px-4
      "
    >
      {/* LEFT - Song Info */}
      <div className="w-[240px]">

        {currentSong ? (
          <>
            <h2 className="font-semibold truncate">
              {currentSong.title}
            </h2>

            <p className="text-sm text-zinc-400 truncate">
              {currentSong.artist}
            </p>
          </>
        ) : (
          <p className="text-sm text-zinc-400">
            No song selected
          </p>
        )}

      </div>

      {/* CENTER - Controls */}
      <div
        className="
          absolute
          left-1/2
          -translate-x-1/2
          flex
          flex-col
          items-center
          justify-center
        "
      >
        {/* Buttons */}
        <div className="flex items-center gap-5 mb-2">

          <button
            onClick={previousSong}
            className="
              hover:text-green-500
              transition
            "
          >
            <SkipBack size={18} />
          </button>

          <button
            onClick={togglePlay}
            className="
              bg-green-500
              text-black
              rounded-full
              p-2
              hover:scale-105
              transition
            "
          >
            {isPlaying ? (
              <Pause color="white" fill="white" size={16} />
            ) : (
              <Play color="white" fill="white" size={16} />
            )}
          </button>

          <button
            onClick={nextSong}
            className="
              hover:text-green-500
              transition
            "
          >
            <SkipForward size={18} />
          </button>

        </div>

        {/* Progress */}
        <div
          className="
            flex
            items-center
            gap-3

            w-[500px]
          "
        >
          <span
            className="
              text-xs
              text-zinc-400
              w-[40px]
              text-right
            "
          >
            {formatTime(currentTime)}
          </span>

          <input
            type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={(e) =>
              seekSong(Number(e.target.value))
            }
            className="w-full"
          />

          <span
            className="
              text-xs
              text-zinc-400
              w-[40px]
            "
          >
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* RIGHT - Volume */}
      <div
        className="
          ml-auto

          flex
          items-center
          justify-end

          gap-3

          pr-4

          w-[160px]
        "
      >
        <Volume2 size={18} />

        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={volume}
          onChange={(e) =>
            changeVolume(
              Number(e.target.value)
            )
          }
          className="w-[90px]"
        />
      </div>
    </div>
  );
}