"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { MapPin, Phone, MessageCircle, ArrowUpRight, Send } from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const ScrollSection = dynamic(() => import("@/components/ScrollSection"), { ssr: false });

const whatsappNumber = "917056540302";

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

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", service: "Room", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim() || form.name.length < 2) newErrors.name = "Please enter your full name";
    if (!/^[6-9]\d{9}$/.test(form.phone)) newErrors.phone = "Enter a valid 10-digit mobile number";
    if (!form.service) newErrors.service = "Please select a service";
    if (!form.message.trim() || form.message.length < 5) newErrors.message = "Message must be at least 5 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) return;
    const text = `Hello VS Heaven,\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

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
                Get in Touch
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-playfair text-white mb-4">
              Contact{" "}
              <span className="italic bg-gradient-to-r from-accent via-yellow-200 to-accent bg-clip-text text-transparent">
                VS Heaven
              </span>
            </h1>
            <p className="text-white/50 font-light max-w-xl mx-auto font-inter text-lg">
              Enquire about Rooms or Celebration Hall — we&apos;re here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <PremiumDivider />

      {/* Main Content */}
      <ScrollSection className="bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                  Contact Info
                </span>
              </div>
              <h2 className="text-3xl font-playfair text-white mb-6">
                Reach <span className="italic text-accent">Out to Us</span>
              </h2>
              <p className="text-white/50 font-light leading-relaxed mb-8 font-inter">
                VS Heaven provides comfortable hotel rooms and a spacious hall for
                parties & celebrations in Palwal.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-accent/20 bg-accent/[0.04] flex items-center justify-center shrink-0 group-hover:bg-accent/[0.08] group-hover:border-accent/40 transition-all duration-500">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white font-playfair mb-1">Address</p>
                    <p className="text-white/40 text-sm font-light leading-relaxed">
                      Building No.889, Rajiv Nagar<br />
                      Near Dhan Mill, Palwal — 121102
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-accent/20 bg-accent/[0.04] flex items-center justify-center shrink-0 group-hover:bg-accent/[0.08] group-hover:border-accent/40 transition-all duration-500">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white font-playfair mb-1">Phone</p>
                    <a href="tel:+917015422714" className="text-white/40 text-sm font-light hover:text-accent transition-colors">
                      +91 7027306641
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-accent/20 bg-accent/[0.04] flex items-center justify-center shrink-0 group-hover:bg-accent/[0.08] group-hover:border-accent/40 transition-all duration-500">
                    <MessageCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white font-playfair mb-1">WhatsApp</p>
                    <a href={`https://wa.me/${whatsappNumber}`} target="_blank" className="text-white/40 text-sm font-light hover:text-accent transition-colors">
                      +91 7027306641
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-sm overflow-hidden border border-white/5">
                <iframe
                  src="https://www.google.com/maps?q=28.1467043,77.3565081&output=embed"
                  width="100%"
                  height="250"
                  loading="lazy"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="p-8 rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6 relative">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
                    Send Enquiry
                  </span>
                </div>

                <div className="space-y-5 relative">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-sm bg-white/[0.03] border border-white/10 text-white placeholder:text-white/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all duration-300"
                    />
                    {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Mobile Number"
                      value={form.phone}
                      onChange={handleChange}
                      maxLength={10}
                      className="w-full px-4 py-3 rounded-sm bg-white/[0.03] border border-white/10 text-white placeholder:text-white/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all duration-300"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-sm bg-white/[0.03] border border-white/10 text-white focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all duration-300 appearance-none">
                      <option value="" className="bg-base-950">Select Service</option>
                      <option value="Room" className="bg-base-950">Room Booking</option>
                      <option value="Hall" className="bg-base-950">Hall Booking</option>
                    </select>
                    {errors.service && <p className="text-red-400 text-sm mt-1">{errors.service}</p>}
                  </div>

                  <div>
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-sm bg-white/[0.03] border border-white/10 text-white placeholder:text-white/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all duration-300 resize-none"
                    />
                    {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
                  </div>

                  <button
                    onClick={handleWhatsApp}
                    className="group relative w-full flex items-center justify-center gap-3 py-4 bg-accent text-white uppercase tracking-[0.3em] text-xs overflow-hidden rounded-sm shadow-2xl shadow-accent/20">
                    <span className="relative z-10">Send via WhatsApp</span>
                    <Send className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                </div>
              </div>
            </motion.div>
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
            <h2 className="text-4xl md:text-6xl font-playfair text-white mb-6 italic leading-tight">
              Visit VS Heaven
            </h2>
            <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-12 font-inter">
              Experience refined comfort and elegant celebrations at VS Heaven — your destination in Palwal.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello VS Heaven, I would like to visit and explore the property.")}`}
              target="_blank"
              className="group relative inline-flex items-center gap-3 px-12 py-5 bg-accent text-white uppercase tracking-[0.3em] text-xs overflow-hidden rounded-sm shadow-2xl shadow-accent/20">
              <span className="relative z-10">Plan Your Visit</span>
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
