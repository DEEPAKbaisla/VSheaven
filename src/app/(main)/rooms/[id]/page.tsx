"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, Check, ArrowLeft } from "lucide-react";
import { getRoomById, type RoomDB } from "@/actions/getrooms";

const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const ScrollSection = dynamic(() => import("@/components/ScrollSection"), { ssr: false });
const RoomGallery = dynamic(() => import("@/components/RoomGallery"), { ssr: false });

const amenities = [
  "Free WiFi",
  "Air Conditioning",
  "Flat Screen TV",
  "Room Service",
  "Attached Bathroom",
  "Complimentary Breakfast",
];

interface Props {
  params: Promise<{ id: string }>;
}

export default function RoomDetailPage({ params }: Props) {
  const [room, setRoom] = useState<RoomDB | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    params.then(({ id }) => {
      getRoomById(id).then((data) => {
        setRoom(data);
        setLoading(false);
      });
    });
  }, [params]);

  if (loading) {
    return (
      <main className="relative min-h-screen bg-background">
        <div className="pt-20" />
        <div className="container mx-auto py-20 px-6">
          <div className="animate-pulse space-y-6">
            <div className="h-96 bg-white/5 rounded-sm" />
            <div className="h-8 bg-white/5 rounded w-1/2" />
            <div className="h-6 bg-white/5 rounded w-1/3" />
          </div>
        </div>
      </main>
    );
  }

  if (!room) {
    return (
      <main className="relative min-h-screen bg-background">
        <div className="pt-20" />
        <div className="container mx-auto py-20 text-center px-6">
          <h2 className="text-2xl font-playfair text-white mb-4">Room Not Found</h2>
          <p className="text-white/40 mb-8">The room you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Rooms
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Compact Hero — room name bar */}
      <section className="relative bg-base-950 pt-28 pb-6 md:pt-32 md:pb-8 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-white/40 hover:text-accent transition-colors text-sm mb-3">
              <ArrowLeft className="w-4 h-4" /> Back to Rooms
            </Link>
            <h1 className="text-3xl md:text-5xl font-playfair text-white">
              {room.name}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Room Content — tight layout */}
      <ScrollSection className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>
              <RoomGallery images={room.image_urls} />

              {/* Amenities */}
              <div className="mt-5 p-5 rounded-sm border border-white/5 bg-white/[0.02]">
                <h3 className="text-lg font-playfair text-white mb-3">Room Amenities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-white/60 text-sm">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:sticky lg:top-24 h-fit">
              <div className="p-6 lg:p-8 rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

                <p className="text-white/50 font-light leading-relaxed mb-4 relative">
                  {room.description}
                </p>

                <div className="flex items-center justify-between mb-5 relative">
                  <div>
                    <span className="text-4xl font-playfair text-accent">₹{room.price}</span>
                    <span className="text-white/40 text-sm font-inter font-light ml-2">/ night</span>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="group relative flex items-center justify-center gap-3 w-full py-4 bg-accent text-white uppercase tracking-[0.3em] text-xs overflow-hidden rounded-sm shadow-2xl shadow-accent/20">
                  <span className="relative z-10">Book This Room</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </Link>

                <p className="text-white/30 text-xs text-center mt-3 relative">
                  No hidden charges · Free cancellation available
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </ScrollSection>

      {/* CTA Section */}
      <section className="bg-base-950 py-28 md:py-36 relative overflow-hidden">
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
            <h2 className="text-4xl md:text-6xl font-playfair text-white mb-5 italic leading-tight">
              Ready to Stay?
            </h2>
            <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-10 font-inter">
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
