/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  animate as motAnimate,
  PanInfo,
} from "framer-motion";
import { FiChevronRight } from "react-icons/fi";

type Item = {
  id: string;
  title: string;
  subtitle?: string;
  img: string;
};

const sample: Item[] = [
  { id: "1", title: "Rio de Janeiro", subtitle: "Brazil", img: "/globe.svg" },
  { id: "2", title: "Manhattan", subtitle: "USA", img: "/file.svg" },
  { id: "3", title: "Bali", subtitle: "Indonesia", img: "/globe.svg" },
];

export default function Carousel({ items = sample }: { items?: Item[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);

  // geometry
  const CARD_WIDTH = 256; // w-64
  const OVERLAP = 56; // negative margin
  const STEP = CARD_WIDTH - OVERLAP; // effective step between cards
  const maxIndex = Math.max(0, items.length - 1);

  useEffect(() => {
    // ensure x snaps to index on mount/idx change
    motAnimate(x, -index * STEP, {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  }, [index, x, STEP]);

  const onDragEnd = (
    _: PointerEvent | TouchEvent | MouseEvent,
    info: PanInfo
  ) => {
    const current = x.get();
    // compute nearest index
    let next = Math.round(-current / STEP);
    // velocity bias
    const v = info.velocity.x;
    if (v < -200) next = Math.min(maxIndex, next + 1);
    if (v > 200) next = Math.max(0, next - 1);
    next = Math.max(0, Math.min(maxIndex, next));
    setIndex(next);
  };

  return (
    <div className="mb-6">
      <div className="relative">
        <div ref={containerRef} className="overflow-visible">
          <div className="flex items-stretch px-4">
            <motion.div
              drag="x"
              style={{ x, display: "flex" }}
              onDragEnd={onDragEnd}
              dragConstraints={{ left: -maxIndex * STEP, right: 0 }}
              whileTap={{ cursor: "grabbing" }}
            >
              {items.map((it, idx) => (
                <div
                  key={it.id}
                  className="relative w-64 h-48 rounded-xl bg-white shadow-lg overflow-hidden flex-shrink-0"
                  style={{ marginLeft: idx === 0 ? 0 : -OVERLAP }}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    style={{ width: "100%", height: "100%" }}
                  >
                    <img
                      src={it.img}
                      alt={it.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute left-4 bottom-4 text-white">
                      <div className="text-xs opacity-90">{it.subtitle}</div>
                      <div className="text-lg font-bold">{it.title}</div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="absolute left-4 bottom-3 bg-black/60 rounded-full px-3 py-2 text-white text-sm">
            See more
          </div>

          <button
            className="absolute right-4 bottom-3 bg-white rounded-full p-2 shadow-md"
            onClick={() => setIndex(Math.min(maxIndex, index + 1))}
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
