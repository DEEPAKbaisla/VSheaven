"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Sparkles, ArrowRight, Calendar, Users, Star, ChevronDown } from "lucide-react";

const floatingIcons = [
  { Icon: Star, x: "15%", y: "20%", delay: 0, size: 14 },
  { Icon: Sparkles, x: "85%", y: "30%", delay: 1, size: 12 },
  { Icon: Star, x: "75%", y: "70%", delay: 0.5, size: 10 },
  { Icon: Sparkles, x: "20%", y: "75%", delay: 1.5, size: 8 },
];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-24 pb-16">
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] bg-accent/5 rounded-full blur-[150px] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />

      {floatingIcons.map(({ Icon, x, y: yPos, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute z-10 text-accent/30 pointer-events-none"
          style={{ left: x, top: yPos }}
          animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon size={size} />
        </motion.div>
      ))}

      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <Image
          src="/images/main-entrance.png"
          alt="VS Heaven's Grand Entrance"
          fill
          priority
          className="object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-background/20 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(18,18,18,0.5)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="relative z-10 text-center px-4 max-w-5xl flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span className="text-[10px] text-accent font-medium uppercase tracking-[0.25em]">VS HEAVEN RESORT</span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
          className="block text-white/70 text-xs uppercase mb-6 tracking-[0.3em] font-light">
          Comfortable Rooms & Elegant Celebration Hall in Palwal
        </motion.span>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair text-white mb-8 leading-[1.05] tracking-tight max-w-3xl">
          Comfort is <br />
          <span className="italic text-accent bg-gradient-to-r from-accent via-yellow-300 to-accent bg-clip-text text-transparent">Everything</span>
        </h1>

        <p className="text-white/60 text-lg md:text-xl font-inter max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          VS Heaven offers well-furnished hotel rooms and a spacious hall for
          parties, birthdays, and celebrations near Dhan Mill, Palwal.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            href="/rooms"
            className="group relative px-10 py-4 bg-accent text-white uppercase tracking-[0.25em] text-xs overflow-hidden rounded-sm shadow-lg shadow-accent/20">
            <span className="relative z-10">Explore Rooms</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Link>
          <Link
            href="/contact"
            className="group px-10 py-4 border border-white/25 text-white uppercase tracking-[0.25em] text-xs hover:border-accent hover:text-accent transition-all duration-300 rounded-sm relative overflow-hidden">
            <span className="relative z-10">Book Now</span>
            <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full max-w-4xl mx-auto mt-6 p-6 rounded-lg border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl relative overflow-hidden z-20 group/booking">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/3 to-accent/0 opacity-0 group-hover/booking:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end relative z-10 text-left">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-accent font-medium flex items-center gap-1.5">
                <Calendar className="w-3 h-3" /> Check-In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/10 rounded py-2.5 px-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent/50 focus:bg-white/[0.06] transition-all font-light"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-accent font-medium flex items-center gap-1.5">
                <Calendar className="w-3 h-3" /> Check-Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/10 rounded py-2.5 px-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent/50 focus:bg-white/[0.06] transition-all font-light"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-accent font-medium flex items-center gap-1.5">
                <Users className="w-3 h-3" /> Guests
              </label>
              <div className="relative">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-white/[0.04] border border-white/10 rounded py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-accent/50 focus:bg-white/[0.06] transition-all font-light appearance-none pr-8">
                  <option value="1" className="bg-zinc-950 text-white">1 Guest</option>
                  <option value="2" className="bg-zinc-950 text-white">2 Guests</option>
                  <option value="3" className="bg-zinc-950 text-white">3 Guests</option>
                  <option value="4" className="bg-zinc-950 text-white">4+ Guests</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40 w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <Link
                href={`/contact?checkin=${checkIn}&checkout=${checkOut}&guests=${guests}`}
                className="group/btn w-full h-[42px] bg-accent hover:bg-accent-dark text-white font-medium rounded transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-accent/25 text-xs tracking-widest uppercase relative overflow-hidden">
                <span className="relative z-10">Check Availability</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
              </Link>
            </div>
          </div>
        </motion.div> */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col items-center mt-10">
          <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
          <span className="text-[9px] uppercase tracking-[0.4em] text-accent/60 mt-3">
            Scroll to Explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
