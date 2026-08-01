"use client";

import Image from "next/image";
import { useState } from "react";

export default function RoomGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="grid grid-cols-1">
      {/* Main image */}
      <div className="relative h-[480px] lg:h-[520px] rounded-sm overflow-hidden">
        <Image
          src={active}
          alt="Room image"
          fill
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      </div>
      {/* Thumbnails */}
      <div className="flex flex-row gap-2 mt-3">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setActive(img)}
            className={`relative w-16 h-16 border rounded-sm overflow-hidden transition-all duration-300 ${
              active === img
                ? "ring-2 ring-accent border-accent/50"
                : "border-white/10 opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={img}
              alt=""
              fill
              unoptimized
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
