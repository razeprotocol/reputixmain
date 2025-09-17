"use client";

import React from "react";
import { motion } from "framer-motion";

const tours = [
  {
    id: "t1",
    title: "Iconic Brazil",
    days: 8,
    price: "$659",
    img: "https://images.pexels.com/photos/18202582/pexels-photo-18202582.jpeg",
  },
  {
    id: "t2",
    title: "Beach Escape",
    days: 6,
    price: "$499",
    img: "https://images.pexels.com/photos/4319736/pexels-photo-4319736.jpeg",
  },
  {
    id: "t3",
    title: "Mountain Trip",
    days: 5,
    price: "$399",
    img: "/file.svg",
  },
];

export default function UpcomingTours() {
  return (
    <div className="mt-4">
      <h5 className="font-semibold mb-2">Upcoming tours</h5>
      <div className="flex gap-3 overflow-x-auto pb-3">
        {tours.map((t) => (
          <div
            key={t.id}
            className="w-64 bg-white rounded-xl shadow-md overflow-hidden flex-shrink-0"
          >
            <motion.div whileHover={{ scale: 1.02 }}>
              <img
                src={t.img}
                alt={t.title}
                className="w-full h-28 object-cover"
              />
              <div className="p-3">
                <div className="text-sm text-gray-500">
                  {t.days} days · from {t.price}/person
                </div>
                <div className="font-semibold mt-1">{t.title}</div>
                <div className="mt-2 flex items-center justify-end">
                  <button className="bg-black text-white py-2 px-4 rounded-full shadow">
                    →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
