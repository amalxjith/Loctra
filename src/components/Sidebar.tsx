import { Heart, House, Library, Plus, Search } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="
        w-[260px]
        bg-black
        text-white
        p-4
        flex
        flex-col
        gap-6">

          
      {/* Logo */}
      <div>
        <h1 className="text-3xl font-bold text-green-500">
          Trackify
        </h1>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4 cursor-pointer hover:text-green-500">
          <House size={22} />
          <span>Home</span>
        </div>

        <div className="flex items-center gap-4 cursor-pointer hover:text-green-500">
          <Search size={22} />
          <span>Search</span>
        </div>

        <div className="flex items-center gap-4 cursor-pointer hover:text-green-500">
          <Library size={22} />
          <span>Your Library</span>
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-6">

        <div className="flex items-center gap-4 mb-4 cursor-pointer hover:text-green-500">
          <Plus size={20} />
          <span>Create Playlist</span>
        </div>

        <div className="flex items-center gap-4 cursor-pointer hover:text-green-500">
          <Heart size={20} />
          <span>Liked Songs</span>
        </div>

      </div>
    </div>
  );
}