/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const cards = [
  {
    img: "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=280,height=280/event-covers/7s/01016f9a-2493-4303-b303-ae25aaf89aed.png",
    subtitle: "Indonesia",
    title: "Bali",
    rating: 4.9,
    reviews: 210,
  },
  {
    img: "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=280,height=280/event-covers/jv/c2151bc8-c47d-4f76-b09c-15fa11834ca3.png",
    subtitle: "Germany",
    title: "Berlin",
    rating: 4.8,
    reviews: 188,
  },
  {
    img: "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=280,height=280/event-covers/b5/f6c3bc21-2f49-4fd1-800f-90694e4c13db.png",
    subtitle: "Brazil",
    title: "Rio de Janeiro",
    rating: 5.0,
    reviews: 143,
  },
  {
    img: "https://i.pinimg.com/736x/54/ce/9a/54ce9a6d135177c70a79b133483f2833.jpg",
    subtitle: "Brazil",
    title: "Rio de Janeiro",
    rating: 5.0,
    reviews: 143,
  },
  {
    img: "https://i.pinimg.com/736x/e4/39/13/e43913de31c5fba8494739e10cb1854c.jpg",
    subtitle: "Indonesia",
    title: "Bali",
    rating: 4.9,
    reviews: 210,
  },
  {
    img: "https://images.pexels.com/photos/12284725/pexels-photo-12284725.jpeg",
    subtitle: "Germany",
    title: "Berlin",
    rating: 4.8,
    reviews: 188,
  },
];

export default function PopularSwiper() {
  const [index, setIndex] = useState(2);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x < -50 && index < cards.length - 1) {
      setIndex((prev) => prev + 1);
    } else if (info.offset.x > 50 && index > 0) {
      setIndex((prev) => prev - 1);
    }
  };

  const next = () => {
    if (index < cards.length - 1) setIndex((prev) => prev + 1);
  };

  const prev = () => {
    if (index > 0) setIndex((prev) => prev - 1);
  };

  return (
    <section className="overflow-hidden h-[32rem] relative">
      <div className="relative flex items-center justify-center h-96">
        {cards.map((card, i) => {
          const offset = i - index;
          return (
            <motion.div
              key={i}
              //@ts-expect-error @ts-ignore
              className="absolute w-[84%] h-96 rounded-[1.5rem] shadow-lg shadow-black/60 overflow-hidden cursor-grab active:cursor-grabbing"
              animate={{
                x: offset * 220,
                scale: offset === 0 ? 1 : 0.85,
                zIndex: -Math.abs(offset),
                opacity: Math.abs(offset) > 2 ? 0 : 1,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              drag={offset === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={handleDragEnd}
            >
              <Link href="/event" className="block w-full h-full">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-sm">{card.subtitle}</div>
                  <div className="text-xl font-semibold">{card.title}</div>
                  <div className="flex items-center gap-2 text-sm opacity-80 mb-3">
                    ⭐ {card.rating} · {card.reviews} reviews
                  </div>

                  {/* See more pill */}
                  {offset === 0 && (
                    <button className="flex items-center justify-between w-full bg-white/30 backdrop-blur-md rounded-full pr-1 py-1 pl-4 shadow-sm">
                      <span className="text-white text-sm">See more</span>
                      <div className="bg-white text-black rounded-full p-3">
                        <FiChevronRight size={24} />
                      </div>
                    </button>
                  )}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation buttons */}
      <div className="absolute inset-0 -mt-28 flex items-center justify-between px-6 pointer-events-none">
        <button
          onClick={prev}
          className="pointer-events-auto p-3 rounded-full bg-white/30 backdrop-blur-md text-white hover:bg-white/40 transition disabled:opacity-20"
          disabled={index === 0}
        >
          <FiChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          className="pointer-events-auto p-3 rounded-full bg-white/30 backdrop-blur-md text-white hover:bg-white/40 transition disabled:opacity-20"
          disabled={index === cards.length - 1}
        >
          <FiChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
