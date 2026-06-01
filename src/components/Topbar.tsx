"use client";

import { useEffect, useState } from "react";

import { User, X } from "lucide-react";

export default function Topbar() {
  
  const [inputName, setInputName] = useState("");

  const [open, setOpen] = useState(false);

  const setUsername = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("spotify-user") || "";
    }
    return "";
  };

  const [name, setName] = useState(setUsername());

  const saveName = () => {
    if (!inputName.trim()) return;

    localStorage.setItem("spotify-user", inputName);

    setName(inputName);

    setOpen(false);

    setInputName("");
  };

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  return (
    <>
      <div
        className="
          h-[64px]

          flex
          items-center
          justify-between

          px-6

          border-b
          border-zinc-800

          bg-zinc-900/95
          backdrop-blur-md

          sticky
          top-0
          z-40
        "
      >
        {/* Greeting */}
        <div>
          <h1 className="text-2xl font-bold">
            {greeting}
            {name && <span>, {name}!</span>}
          </h1>

          <p
            className="
              text-sm
              text-zinc-400
              mt-[2px]
            "
          >
            Your local music collection
          </p>
        </div>

<div className="relative">

        {/* Profile Button */}
        <button
          onClick={() => setOpen(true)}
          className="
            w-10
            h-10

            rounded-full

            bg-zinc-800
            hover:bg-zinc-700

            flex
            items-center
            justify-center

            transition
          "
        >
          <User size={18} />
        </button>
    {/* Dropdown */}
  {open && (
    <div
      className="
        absolute
        right-0
        top-14

        w-[300px]

        bg-zinc-900

        border
        border-zinc-800

        rounded-xl

        p-4

        shadow-2xl

        z-50
      "
    >
      <h2
        className="
          text-white
          font-semibold
          mb-4
        "
      >
        Profile
      </h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={inputName}
        onChange={(e) =>
          setInputName(
            e.target.value
          )
        }
        className="
          w-full

          bg-zinc-800
          text-white

          px-4
          py-3

          rounded-lg

          outline-none

          border
          border-zinc-700

          focus:border-green-500
        "
      />

      <button
        onClick={saveName}
        className="
          w-full

          mt-4

          bg-green-500
          hover:bg-green-400

          text-black
          font-semibold

          py-3

          rounded-lg

          transition
        "
      >
        Save
      </button>
    </div>
  )}
        
</div>
      </div>

    </>
  );
}
