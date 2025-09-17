/* eslint-disable @next/next/no-img-element */
import React from "react";

export default function HeaderProfile() {
  return (
    <div className="px-4 flex items-center justify-start gap-4 mb-4">
      <img
        src="https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D"
        alt="avatar"
        className="w-12 h-12 rounded-full shadow-md object-cover"
      />
      <div>
        <h2
          className="text-2xl font-medium flex items-center gap-1"
          style={{ color: "var(--foreground)" }}
        >
          Hello! <div style={{ color: "var(--foreground)" }}>Adom</div>
        </h2>
        <p
          className="text-sm opacity-70"
          style={{ color: "var(--foreground)" }}
        >
          Adventure is awaits for you
        </p>
      </div>
    </div>
  );
}
