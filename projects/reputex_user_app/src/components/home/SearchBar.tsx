"use client";

import { FiSearch, FiSliders } from "react-icons/fi";
import React from "react";

export default function SearchBar() {
  return (
    <div className="px-4 mb-4">
      <div
        className="flex items-center rounded-full pr-1 pl-4 py-1 border"
        style={{
          background: "var(--secondary)",
          borderColor: "rgba(0,0,0,0.06)",
        }}
      >
        <FiSearch
          size={24}
          style={{ color: "var(--foreground)" }}
          className="mr-3"
        />
        <input
          className="flex-1 outline-none text-sm bg-transparent"
          placeholder="Search"
          aria-label="search"
          style={{ color: "var(--foreground)" }}
        />
        <button
          style={{ background: "var(--primary)" }}
          className="ml-3 rounded-full p-4 
        text-white flex items-center justify-center"
        >
          <FiSliders size={16} />
        </button>
      </div>
    </div>
  );
}
