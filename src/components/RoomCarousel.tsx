"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import Image from "next/image";
import ScrollSection from "./ScrollSection";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { getRooms } from "@/actions/room";

interface RoomUI {
  title: string;
  description: string;
  image: string;
  price: string;
}

const defaultRooms: RoomUI[] = [
  {
    title: "Celestial Suite",
    description: "Experience panoramic views and celestial comfort.",
    image: "/images/room-1.png",
    price: "₹1,200",
  },
  {
    title: "Serenity Sanctuary",
    description: "A peaceful retreat designed for ultimate relaxation.",
    image: "/images/room-2.png",
    price: "₹1,550",
  },
  {
    title: "Royal Haven",
    description: "Opulent luxury tailored for royalty.",
    image: "/images/room-3.png",
    price: "₹1,800",
  },
];

interface RoomDB {
  name: string;
  description: string;
  roomType: "AC" | "NON_AC";
  dayBasePrice: number;
  dayExtraHourPrice: number;
  nightBasePrice: number;
  nightExtraHourPrice: number;
  image_url: string;
}

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="w-3 h-3 fill-accent text-accent" />
      ))}
    </div>
  );
}

export default function RoomCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });

  const [rooms, setRooms] = useState<RoomUI[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    const fetchRooms = async () => {
      const data = await getRooms();

      if (data.length > 0) {
        setRooms(
          data.map((room: RoomDB) => ({
            title: room.name,
            description: room.description,
            image: room.image_url,
            price: `₹${room.dayBasePrice.toLocaleString()}`,
          }))
        );
      } else {
        setRooms(defaultRooms);
      }
    };

    fetchRooms();
  }, []);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <ScrollSection id="rooms" className="bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />
      
      <div className="container mx-auto px-6 mb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
              Curated Accommodations
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-playfair text-white mb-4">
            Relax in{" "}
            <span className="italic text-accent">Style & Comfort</span>
          </h2>
          <p className="text-white/50 font-light max-w-xl mx-auto font-inter">
            Each room is thoughtfully designed to provide you with the perfect blend of comfort and elegance.
          </p>
        </motion.div>
      </div>

      <div className="relative group z-10">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {rooms.map((room, index) => (
              <div
                key={index}
                className="flex-[0_0_90%] md:flex-[0_0_50%] lg:flex-[0_0_38%] min-w-0 pl-6 first:pl-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group/card relative overflow-hidden rounded-sm"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover/card:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <div className="flex items-center gap-2 mb-3">
                        <StarRating />
                        <span className="text-white/60 text-[10px] uppercase tracking-wider">Premium</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-playfair text-white mb-2">
                        {room.title}
                      </h3>
                      <p className="text-white/60 text-sm font-light max-w-md mb-4 line-clamp-2">
                        {room.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-accent text-lg font-playfair">
                          {room.price}
                          <span className="text-white/40 text-xs font-inter font-light ml-1">/ night</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={scrollPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-white/10 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-accent hover:border-accent transition-all z-10 md:left-8 opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={scrollNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-white/10 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-accent hover:border-accent transition-all z-10 md:right-8 opacity-0 group-hover:opacity-100"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {scrollSnaps.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8 relative z-10">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === selectedIndex
                  ? "w-8 bg-accent"
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </ScrollSection>
  );
}
