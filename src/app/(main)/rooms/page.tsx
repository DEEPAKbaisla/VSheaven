"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Star, Snowflake, Sun, Clock } from "lucide-react";
import { getAllRooms, type RoomDB } from "@/actions/getrooms";

const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const ScrollSection = dynamic(() => import("@/components/ScrollSection"), { ssr: false });

const PremiumDivider = () => (
  <div className="flex items-center justify-center gap-4 py-8 opacity-40">
    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent/50" />
    <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M12 2L15 9H9L12 2Z" fill="currentColor" />
      <path d="M12 22L9 15H15L12 22Z" fill="currentColor" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent/50" />
  </div>
);

const formatPrice = (price: number) => `₹${price.toLocaleString()}`;

const getRoomTypeBadge = (type: "AC" | "NON_AC") => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-white/5 border border-white/10">
    {type === "AC" ? (
      <>
        <Snowflake className="w-3 h-3" />
        AC
      </>
    ) : (
      <>
        <Sun className="w-3 h-3" />
        Non-AC
      </>
    )}
  </span>
);

export default function RoomsPage() {
  const [rooms, setRooms] = useState<RoomDB[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getAllRooms().then((data) => {
      setRooms(data);
      setLoading(false);
    });
  }, []);

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <div className="pt-20" />

      {/* Hero Section */}
      <section className="relative bg-base-950 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                Curated Accommodations
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-playfair text-white mb-4">
              Our{" "}
              <span className="italic bg-gradient-to-r from-accent via-yellow-200 to-accent bg-clip-text text-transparent">
                Rooms
              </span>
            </h1>
            <p className="text-white/50 font-light max-w-xl mx-auto font-inter text-lg">
              Each room is thoughtfully designed to provide the perfect blend of comfort and elegance.
            </p>
          </motion.div>
        </div>
      </section>

      <PremiumDivider />

      {/* Room Grid */}
      <ScrollSection className="bg-background">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/3] bg-white/5 rounded-sm mb-4" />
                  <div className="h-6 bg-white/5 rounded w-2/3 mb-2" />
                  <div className="h-4 bg-white/5 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : rooms.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/40 text-lg">No rooms available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map((room, index) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  onClick={() => router.push(`/rooms/${room.id}`)}
                  className="group relative overflow-hidden rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-accent/25 hover:bg-white/[0.04] transition-all duration-500 cursor-pointer">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={room.image_urls[0]}
                      alt={room.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        {getRoomTypeBadge(room.roomType)}
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                          ))}
                        </div>
                      </div>
                      <h3 className="text-xl md:text-2xl font-playfair text-white mb-1">
                        {room.name}
                      </h3>
                      <p className="text-white/50 text-sm font-light line-clamp-2 mb-3">
                        {room.description}
                      </p>
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-2 text-white/60 text-xs">
                          <Clock className="w-3 h-3 text-accent" />
                          <span>Day: 8 AM - 8 PM | Night: 8 PM - 8 AM</span>
                        </div>
                        <div className="flex items-center gap-4 text-white/70 text-sm">
                          <span className="flex items-center gap-1">
                            <Sun className="w-3 h-3 text-amber-400" />
                            {formatPrice(room.dayBasePrice)} (6-8h)
                          </span>
                          <span className="flex items-center gap-1">
                            <Snowflake className="w-3 h-3 text-blue-400" />
                            {formatPrice(room.nightBasePrice)} (12h)
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-accent text-lg font-playfair">
                          {formatPrice(room.dayBasePrice)}
                          <span className="text-white/40 text-xs font-inter font-light ml-1">/ day</span>
                        </span>
                        <span className="text-white/30 text-xs uppercase tracking-wider group-hover:text-accent transition-colors duration-500 inline-flex items-center gap-1">
                          View <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </ScrollSection>

      <PremiumDivider />

      {/* CTA Section */}
      <section className="bg-base-950 py-32 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,40,0.15),transparent_70%)]" />
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                Ready to Book?
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-playfair text-white mb-6 italic leading-tight">
              Your Comfort Awaits
            </h2>
            <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-12 font-inter">
              Experience refined comfort at VS Heaven — your destination in Palwal.
            </p>
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 px-12 py-5 bg-accent text-white uppercase tracking-[0.3em] text-xs overflow-hidden rounded-sm shadow-2xl shadow-accent/20">
              <span className="relative z-10">Book Your Experience</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
