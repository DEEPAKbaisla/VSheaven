"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";

interface Props {
  id: string;
  name: string;
  description: string;
  image_urls: string[];
  price: number;
}

export default function RoomCard({
  id,
  name,
  description,
  image_urls,
  price,
}: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    router.push(`/rooms/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group relative overflow-hidden rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-accent/25 hover:bg-white/[0.04] transition-all duration-500 cursor-pointer">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image_urls[0]}
          alt={name}
          fill
          unoptimized
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-0.5 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-accent text-accent" />
            ))}
          </div>
          <h3 className="text-xl md:text-2xl font-playfair text-white mb-1">
            {loading ? "Loading..." : name}
          </h3>
          <p className="text-white/50 text-sm font-light line-clamp-2 mb-3">
            {description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-accent text-lg font-playfair">
              ₹{price}
              <span className="text-white/40 text-xs font-inter font-light ml-1">/ night</span>
            </span>
            <span className="text-white/30 text-xs uppercase tracking-wider group-hover:text-accent transition-colors duration-500 inline-flex items-center gap-1">
              View <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
