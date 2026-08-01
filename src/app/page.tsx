"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { BedDouble, Sparkles, MapPin, Star, ArrowUpRight } from "lucide-react";

const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const HallSection = dynamic(() => import("@/components/HallSection"), { ssr: false });
const RoomCarousel = dynamic(() => import("@/components/RoomCarousel"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const Faq = dynamic(() => import("@/components/Faq"), { ssr: false });

const highlights = [
  {
    icon: BedDouble,
    title: "Premium Rooms",
    description: "Clean, comfortable stays with modern amenities",
    gradient: "from-amber-500/20 via-amber-500/5 to-transparent",
  },
  {
    icon: Sparkles,
    title: "Celebration Hall",
    description: "Spacious venue for birthdays and family events",
    gradient: "from-rose-500/20 via-rose-500/5 to-transparent",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Conveniently located near Dhan Mill, Palwal",
    gradient: "from-blue-500/20 via-blue-500/5 to-transparent",
  },
  {
    icon: Star,
    title: "Trusted Service",
    description: "Warm hospitality with attention to every detail",
    gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
  },
];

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

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base-950">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="w-56 h-px bg-gradient-to-r from-transparent via-accent to-transparent mb-8 origin-center"
            />
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-3xl font-playfair text-white tracking-[0.35em]">
              VS HEAVEN
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-4 text-[10px] uppercase tracking-[0.45em] text-white/40">
              Luxury Hospitality
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}>
        <Navbar />
        <Hero />

        <div className="space-y-0">
          <section className="relative bg-base-950 border-y border-white/5 py-20 md:py-28 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-14">
                <span className="text-accent uppercase tracking-[0.35em] text-[10px] mb-4 block font-medium">
                  Why Choose Us
                </span>
                <h2 className="text-3xl md:text-5xl font-playfair text-white">
                  The VS Heaven <span className="italic text-accent">Difference</span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="group relative p-8 rounded-lg border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 text-center lg:text-left flex flex-col items-center lg:items-start hover:border-accent/25 hover:bg-white/[0.04]">
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-accent/20 bg-accent/[0.04] mb-6 group-hover:bg-accent/[0.08] group-hover:border-accent/40 transition-all duration-500 relative">
                      <item.icon className="w-5 h-5 text-accent transition-all duration-500 group-hover:scale-110 group-hover:rotate-3" />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    
                    <h3 className="text-white font-playfair text-lg mb-3 tracking-wide relative">
                      {item.title}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent/50 group-hover:w-full transition-all duration-500" />
                    </h3>
                    <p className="text-white/50 text-sm font-light leading-relaxed relative">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <PremiumDivider />

          <section className="relative bg-background py-28 md:py-36 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            
            <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-8">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                    Our Philosophy
                  </span>
                </div>
                <h3 className="text-4xl md:text-6xl font-playfair text-white mb-8 leading-tight tracking-tight">
                  The Art of{" "}
                  <span className="italic bg-gradient-to-r from-accent via-yellow-200 to-accent bg-clip-text text-transparent">Hospitality</span>
                </h3>
                <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto font-inter">
                  We believe that true luxury is not just about what you see,
                  but how you feel. Our team of dedicated professionals is here
                  to ensure that every moment of your stay is nothing short of
                  perfection.
                </p>
              </motion.div>
            </div>
          </section>

          <PremiumDivider />
          <RoomCarousel />
          
          <PremiumDivider />
          <HallSection />

          <PremiumDivider />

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
                    Reserve Your Stay
                  </span>
                </div>
                <h2 className="text-5xl md:text-7xl font-playfair text-white mb-6 italic leading-tight">
                  Begin Your Journey
                </h2>
                <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-12 font-inter">
                  Experience refined comfort and elegant celebrations at VS
                  Heaven — your destination in Palwal.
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
        </div>

        <Faq />
        <Footer />
      </motion.div>
    </main>
  );
}
