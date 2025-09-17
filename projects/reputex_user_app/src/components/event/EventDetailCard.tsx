"use client";

import React from "react";
import { FiStar } from "react-icons/fi";
import Progress from "./Progress";

export default function EventDetailCard() {
  return (
    <div className="-mt-48 relative z-50">
      <div
        className="rounded-[2rem] px-4 pt-4 pb-32 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(-45deg, #254aafff 0%, #960585ff 25%, #440596ff 50%, #254aafff 75%, #960585ff 100%)",
          backgroundSize: "400% 400%",
          animation: "gradientShift 8s ease infinite",
        }}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm text-white/70">Brazil</div>
            <h2 className="text-2xl font-bold text-white">Rio de Janeiro</h2>
          </div>

          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white">
              <FiStar /> <span className="text-sm">5.0</span>
            </div>
            <div className="text-sm mt-2 text-white/70">143 reviews</div>
          </div>
        </div>

        <p className="text-sm mt-3 text-white/80">
          Rio de Janeiro, often simply called Rio, is one of Brazil&apos;s most
          iconic cities, renowned for its dramatic landscape and vibrant
          culture.
        </p>

        <div className="mt-3">
          <a className="text-sm underline text-white/90 hover:text-white">
            Read more
          </a>
        </div>
        <div className="flex gap-4 mt-4 mb-4">
          <div className="rounded-full px-4 py-2 w-32 text-center bg-white text-gray-900 font-medium">
            RSVP
          </div>
          <div className="rounded-full px-4 py-2 w-32 text-center bg-white/20 backdrop-blur-sm text-white border border-white/30 font-medium">
            Share
          </div>
        </div>

        <Progress />
      </div>

      {/* CSS Animation for gradient */}
      <style jsx>{`
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}
