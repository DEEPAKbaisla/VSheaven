"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import ScrollSection from "./ScrollSection";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HallSection() {
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <ScrollSection id="hall" className="bg-base-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/3 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                Spacious & Elegant Hall
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-playfair text-white mb-8 leading-tight tracking-tight">
              Designed for{" "}
              <br />
              <span className="italic bg-gradient-to-r from-accent via-yellow-200 to-accent bg-clip-text text-transparent">
                Celebrations That Matter
              </span>
            </h2>

            <p className="text-white/60 text-lg font-light leading-relaxed mb-8 font-inter">
              Our hall offers a clean, spacious, and well-lit environment,
              perfect for birthdays, family functions, and private celebrations.
              The open layout allows flexible seating and decoration, making it
              suitable for every special occasion.
            </p>

            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8 mt-4">
              <div className="group/stat">
                <span className="block text-xl md:text-2xl font-playfair text-accent mb-1 transition-colors group-hover/stat:text-yellow-300">
                  Spacious
                </span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 block leading-tight">
                  Open Layout
                </span>
              </div>

              <div className="group/stat">
                <span className="block text-xl md:text-2xl font-playfair text-accent mb-1 transition-colors group-hover/stat:text-yellow-300">
                  Bright
                </span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 block leading-tight">
                  Well-Lit Interior
                </span>
              </div>

              <div className="group/stat">
                <span className="block text-xl md:text-2xl font-playfair text-accent mb-1 transition-colors group-hover/stat:text-yellow-300">
                  Flexible
                </span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 block leading-tight">
                  Easy Decoration
                </span>
              </div>
            </div>

            <Link
              href="/hall"
              className="group mt-10 inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.25em] hover:text-yellow-300 transition-colors">
              Explore Hall Details
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="relative p-4 group">
            <div className="absolute -inset-1.5 border border-accent/20 rounded-sm pointer-events-none translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
            <div className="absolute -inset-1.5 border border-white/5 rounded-sm pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 delay-75" />
            
            <div className="absolute -top-5 left-4">
              <p className="text-white/50 text-[10px] uppercase tracking-[0.3em]">
                Space • Comfort • Celebration
              </p>
            </div>

            <div
              ref={ref}
              className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
              <motion.div
                style={{ y, scale: 1.1 }}
                className="absolute inset-0">
                <Image
                  src="/images/hall.png"
                  alt="VS Heaven Celebration Hall"
                  fill
                  priority
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-accent/60" />
                  <span className="text-white/70 text-xs uppercase tracking-[0.2em] font-light">
                    Celebration Hall
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
