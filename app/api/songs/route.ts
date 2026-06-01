import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const songsDictionary = path.join(process.cwd(), "public/songs");

  const files = fs
    .readdirSync(songsDictionary)
    .filter((file) => file.endsWith(".mp3"));

  const songs = files.map((file, index) => ({
    id: index + 1,
    title: file.replace(".mp3", ""),
    artist: "Unknown Artist",
    cover: `https://picsum.photos/300?random=${index}`,
    audio: `/songs/${file}`,
  }));

  return NextResponse.json(songs);
}
