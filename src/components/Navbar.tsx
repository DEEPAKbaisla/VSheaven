"use client";

import { useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Car, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { Button } from "./ui/button";

import { ADMIN_EMAIL } from "@/lib/constants";

export default function Navbar() {
  const { data: session } = useSession();
  const user = session?.user;
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (latest > previous && latest > 150) {
      setHidden(true);
      setMenuOpen(false);
    } else {
      setHidden(false);
    }

    setScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rooms", href: "/rooms" },
    { name: "Hall", href: "/hall" },
    { name: "Contact", href: "/contact" },
  ];

  const isAdmin =
    user?.role === "ADMIN" || user?.email === ADMIN_EMAIL;

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between",
          scrolled ? "glass-effect py-3" : "bg-transparent",
        )}>
        <Link href="/" className="group">
          <h1 className="text-2xl font-playfair tracking-tighter text-white group-hover:text-accent transition-colors">
            VS HEAVEN
          </h1>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-inter tracking-widest uppercase text-white/80 hover:text-accent transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 mr-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="outline-none">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt="user avatar"
                      className="h-10 w-10 rounded-full border border-white/20 object-cover"
                    />
                  ) : (
                    <UserRound className="h-9 w-9 rounded-full bg-zinc-300 p-1" />
                  )}
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="font-medium">{user.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {user.email}
                    </span>
                    <span
                      className={`mt-1 w-fit rounded-full px-2 py-0.5 text-xs capitalize ${
                        isAdmin
                          ? "bg-red-100 text-red-600"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                      {isAdmin ? "Admin" : "User"}
                    </span>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                  <Link href="/my-bookings" className="flex items-center gap-2">
                    <Car className="h-4 w-4" />
                    My Bookings
                  </Link>
                </DropdownMenuItem>

                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" />
                      Admin Portal
                    </Link>
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => {
                    signOut({ callbackUrl: "/" });
                    setMenuOpen(false);
                  }}
                  className="text-red-600 focus:text-red-600 cursor-pointer">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" asChild className="border-white/20 text-white hover:bg-white/10">
                <Link href="/signup">Get started</Link>
              </Button>
              <Button asChild>
                <Link href="/signin">Login</Link>
              </Button>
            </div>
          )}
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-lg pt-24 pb-8 md:hidden">
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-sm uppercase tracking-widest hover:text-accent transition">
                  {link.name}
                </Link>
              ))}

              {user ? (
                <button
                  onClick={() => {
                    signOut({ callbackUrl: "/" });
                    setMenuOpen(false);
                  }}
                  className="text-white text-sm uppercase tracking-widest hover:text-accent transition">
                  Logout
                </button>
              ) : (
                <Link
                  href="/signin"
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-sm uppercase tracking-widest hover:text-accent transition">
                  Sign In
                </Link>
              )}

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 px-8 py-3 bg-accent text-white text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-accent-dark transition">
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

