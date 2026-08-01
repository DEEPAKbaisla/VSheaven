"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const ScrollSection = dynamic(() => import("@/components/ScrollSection"), { ssr: false });

const whatsappNumber = "917056540302";
const message = `Hello VS Heaven,
I want to enquire about Hall booking.
Please share availability and charges.`;

const features = [
  { icon: " spacious", label: "Spacious Open Hall" },
  { icon: "🎉", label: "Suitable for Parties & Celebrations" },
  { icon: "✨", label: "Clean & Well-Maintained" },
  { icon: "💡", label: "Good Lighting & Fans" },
  { icon: "🎨", label: "Decoration Friendly Space" },
  { icon: "♿", label: "Easy Accessibility" },
];

const idealFor = [
  { title: "Birthday Parties", description: "Make your birthday unforgettable" },
  { title: "Family Functions", description: "Celebrate together in style" },
  { title: "Small Gatherings", description: "Intimate celebrations with loved ones" },
  { title: "Private Celebrations", description: "Exclusive events tailored for you" },
];

const stats = [
  { value: "Spacious", label: "Open layout for flexible arrangements" },
  { value: "Bright", label: "Well-lit with natural lighting" },
  { value: "Flexible", label: "Adapts to any event style" },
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

export default function HallPage() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <div className="pt-20" />

      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <Image
          src="/images/hall.png"
          alt="VS Heaven Celebration Hall"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

        <div className="absolute inset-0 flex items-end pb-16 md:pb-24">
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                  Celebration Venue
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-playfair text-white mb-4 leading-tight">
                Celebration &{" "}
                <span className="italic bg-gradient-to-r from-accent via-yellow-200 to-accent bg-clip-text text-transparent">
                  Party Hall
                </span>
              </h1>
              <p className="text-white/60 mt-4 max-w-2xl font-light text-lg font-inter">
                A spacious and elegant hall at VS Heaven, perfect for birthdays,
                family functions, and special celebrations in Palwal.
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                target="_blank"
                className="group relative inline-flex items-center gap-3 mt-8 px-10 py-4 bg-accent text-white uppercase tracking-[0.3em] text-xs overflow-hidden rounded-sm shadow-2xl shadow-accent/20">
                <span className="relative z-10">Enquire on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <PremiumDivider />

      {/* About Hall */}
      <ScrollSection className="bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                  About the Hall
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-playfair text-white mb-6">
                A Venue for{" "}
                <span className="italic text-accent">Memorable Events</span>
              </h2>
              <p className="text-white/50 font-light leading-relaxed mb-4 font-inter">
                VS Heaven offers a clean, spacious, and well-lit hall designed for
                hosting memorable celebrations. The open layout allows flexible
                seating and decoration arrangements, making it suitable for
                various types of events.
              </p>
              <p className="text-white/50 font-light leading-relaxed font-inter">
                Whether it is a birthday party, family gathering, or small
                celebration, our hall provides a comfortable and peaceful
                environment for you and your guests.
              </p>

              <div className="grid grid-cols-3 gap-6 mt-10">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.value}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="text-center group">
                    <div className="text-accent font-playfair text-xl mb-1 group-hover:text-yellow-300 transition-colors duration-300">
                      {stat.value}
                    </div>
                    <div className="text-white/30 text-xs font-light">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative">
              <div className="relative rounded-sm overflow-hidden border border-white/5">
                <Image
                  src="/images/decorate.png"
                  alt="VS Heaven Hall Interior"
                  width={600}
                  height={400}
                  className="object-cover w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/10 rounded-sm -z-10" />
            </motion.div>
          </div>
        </div>
      </ScrollSection>

      <PremiumDivider />

      {/* Hall Features */}
      <ScrollSection className="bg-base-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                Hall Features
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-playfair text-white">
              Everything You{" "}
              <span className="italic text-accent">Need</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm text-center hover:border-accent/25 hover:bg-white/[0.04] transition-all duration-500">
                <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="text-3xl mb-4">{feature.icon}</div>
                <p className="text-white font-playfair text-lg relative">{feature.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      <PremiumDivider />

      {/* Ideal For */}
      <ScrollSection className="bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                Perfect For
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-playfair text-white">
              Ideal For{" "}
              <span className="italic text-accent">Every Occasion</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {idealFor.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm text-center hover:border-accent/25 hover:bg-white/[0.04] transition-all duration-500">
                <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <h3 className="text-white font-playfair text-lg mb-2 relative">{item.title}</h3>
                <p className="text-white/40 text-sm font-light relative">{item.description}</p>
              </motion.div>
            ))}
          </div>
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
                Book Your Event
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-playfair text-white mb-6 italic leading-tight">
              Celebrate in Elegance
            </h2>
            <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-12 font-inter">
              Contact VS Heaven today to check availability and pricing for your special occasion.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
              target="_blank"
              className="group relative inline-flex items-center gap-3 px-12 py-5 bg-accent text-white uppercase tracking-[0.3em] text-xs overflow-hidden rounded-sm shadow-2xl shadow-accent/20">
              <span className="relative z-10">Contact on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
