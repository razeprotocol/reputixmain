"use client";

import React from "react";
import { FiHeart, FiChevronLeft } from "react-icons/fi";

export default function EventHero({ img }: { img: string }) {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-b-3xl z-0">
      <img src={img} alt="cover" className="w-full h-full object-cover" />

      <div className="absolute top-4 left-4">
        <button className="bg-white/80 p-2 rounded-full shadow">
          <FiChevronLeft />
        </button>
      </div>

      <div className="absolute top-4 right-4">
        <button className="bg-white/80 p-2 rounded-full shadow">
          <FiHeart />
        </button>
      </div>
    </div>
  );
}
