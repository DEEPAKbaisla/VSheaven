"use client";

import { BedSingle, Calendar, Cog, LayoutDashboard, ChevronRight, PlusCircle, DollarSign } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
  },
  {
    label: "Rooms",
    icon: BedSingle,
    href: "/admin/rooms",
  },
  {
    label: "Add Room",
    icon: PlusCircle,
    href: "/admin/rooms/new",
  },
  {
    label: "Pricing",
    icon: DollarSign,
    href: "/admin/pricing",
  },
  {
    label: "Bookings",
    icon: Calendar,
    href: "/admin/booking",
  },
  {
    label: "Settings",
    icon: Cog,
    href: "/admin/settings",
  },
];

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex h-full flex-col overflow-y-auto bg-base-950 border-r border-white/5">
        <div className="px-6 py-5 border-b border-white/5">
          <p className="text-white/30 text-[10px] uppercase tracking-[0.35em] font-medium">
            Navigation
          </p>
        </div>
        <div className="flex-1 py-3">
          {routes.map((route, index) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={`${route.label}-${index}`}
                href={route.href}
                className={cn(
                  "group flex items-center gap-3 mx-3 px-3 py-2.5 rounded-sm text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-accent bg-accent/10"
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}>
                <route.icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors duration-200",
                    isActive ? "text-accent" : "text-white/30 group-hover:text-white/60"
                  )}
                />
                {route.label}
                {isActive && (
                  <ChevronRight className="h-3 w-3 ml-auto text-accent/50" />
                )}
              </Link>
            );
          })}
        </div>
        <div className="px-6 py-4 border-t border-white/5">
          <p className="text-white/20 text-[10px] uppercase tracking-wider">
            VS Heaven Admin
          </p>
        </div>
      </div>

      {/* Mobile bottom tabs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-base-950 border-t border-white/5 flex justify-around items-center h-16 safe-area-bottom">
        {routes.map((route, index) => {
          const isActive = pathname === route.href;
          return (
            <Link
              key={`${route.label}-${index}`}
              href={route.href}
              className={cn(
                "flex flex-col items-center justify-center text-xs font-medium transition-all py-1 flex-1",
                isActive ? "text-accent" : "text-white/30"
              )}>
              <route.icon
                className={cn(
                  "h-5 w-5 mb-1 transition-colors",
                  isActive ? "text-accent" : "text-white/30"
                )}
              />
              {route.label}
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default Sidebar;
