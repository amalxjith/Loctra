"use client";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Song } from "../types/song";

interface PlayerContextType {
  songs: Song[];
  currentIndex: number;
  currentSong: Song | null;
  isPlaying: boolean;
  playSong: (song: Song, index: number) => void;
  togglePlay: () => void;
  setSongs: (songs: Song[]) => void;
  currentTime: number;
  duration: number;
  volume: number;
  seekSong: (time: number) => void;
  changeVolume: (value: number) => void;
  nextSong: () => void;
  previousSong: () => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [songs, setSongs] = useState<Song[]>([]);

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime);
        setDuration(audioRef.current.duration || 0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const playSong = (song: Song, index: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(song.audio);
    audio.volume = volume;
    audio.play();
    audio.onended = () => {
      const nextIndex = (index + 1) % songs.length;

      playSong(songs[nextIndex], nextIndex);
    };
    audioRef.current = audio;
    setCurrentSong(song);
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    if (songs.length === 0) return;
    const nextIndex = (currentIndex + 1) % songs.length;
    playSong(songs[nextIndex], nextIndex);
  };

  const previousSong = () => {
    if (songs.length === 0) return;
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    playSong(songs[prevIndex], prevIndex);
  };

  const seekSong = (time: number) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = time;

    setCurrentTime(time);
  };

  const changeVolume = (value: number) => {
    if (!audioRef.current) return;

    audioRef.current.volume = value;

    setVolume(value);
  };

  return (
    <PlayerContext.Provider
      value={{
        songs,
        currentSong,
        currentIndex,
        isPlaying,
        playSong,
        setSongs,
        togglePlay,
        currentTime,
        duration,
        volume,
        nextSong,
        previousSong,
        seekSong,
        changeVolume,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used inside PlayerProvider");
  }

  return context;
}
