import { Instagram, Facebook, Twitter, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-base-950 border-t border-white/5 py-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-accent/2 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-playfair text-white mb-6 tracking-tight">
              VS <span className="text-accent italic">HEAVEN</span>
            </h2>
            <p className="text-white/40 font-light text-sm leading-relaxed">
              Crafting unforgettable moments in the most exquisite destinations. 
              The ultimate luxury experience awaits.
            </p>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-accent hover:border-accent transition-all duration-300 hover:-translate-y-0.5">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-accent hover:border-accent transition-all duration-300 hover:-translate-y-0.5">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-accent hover:border-accent transition-all duration-300 hover:-translate-y-0.5">
                <Twitter size={16} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-accent mb-6 font-medium">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="group inline-flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm font-light">
                  Home
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="group inline-flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm font-light">
                  Rooms & Suites
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="/hall" className="group inline-flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm font-light">
                  Celebration Hall
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="group inline-flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-sm font-light">
                  Contact Us
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 transition-all" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-accent mb-6 font-medium">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/40 text-sm font-light">
                <MapPin className="w-4 h-4 text-accent/60 mt-0.5 shrink-0" />
                <span>Building No.889, Rajiv Nagar<br />Palwal, India</span>
              </li>
              <li>
                <a href="tel:+917015422714" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors text-sm font-light">
                  <Phone className="w-4 h-4 text-accent/60 shrink-0" />
                  +91 7027306641
                </a>
              </li>
              <li>
                <a href="mailto:hello@vsheaven.com" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors text-sm font-light">
                  <Mail className="w-4 h-4 text-accent/60 shrink-0" />
                  hello@vsheaven.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-accent mb-6 font-medium">Newsletter</h4>
            <p className="text-white/40 text-sm font-light mb-4 leading-relaxed">
              Subscribe for exclusive offers and updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/[0.04] border border-white/10 rounded-l-sm px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 transition-all font-light"
              />
              <button className="px-4 py-2.5 bg-accent text-white text-xs uppercase tracking-wider rounded-r-sm hover:bg-accent-dark transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-white/20">
            © 2026 VS HEAVEN — All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
