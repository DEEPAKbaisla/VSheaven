import { auth } from "@/auth";
import { prisma } from "@/lib/prisma/client";
import { BedDouble, Users, Shield, CalendarCheck } from "lucide-react";

export default async function AdminPage() {
  const session = await auth();

  const [totalRooms, availableRooms, totalUsers, adminUsers] = await Promise.all([
    prisma.room.count(),
    prisma.room.count({ where: { isAvailable: true } }),
    prisma.profile.count(),
    prisma.profile.count({ where: { role: "ADMIN" } }),
  ]);

  const stats = [
    {
      label: "Total Rooms",
      value: totalRooms,
      icon: BedDouble,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: "Available",
      value: availableRooms,
      icon: CalendarCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Total Users",
      value: totalUsers,
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Admins",
      value: adminUsers,
      icon: Shield,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
            Admin Dashboard
          </span>
        </div>
        <h1 className="text-3xl font-playfair text-white">
          Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}
        </h1>
        <p className="text-white/40 mt-1 font-light">
          Here&apos;s an overview of your property
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative p-6 rounded-sm border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-accent/20 transition-all duration-300">
            <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/40 text-sm font-light">{stat.label}</span>
                <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className={`text-3xl font-playfair ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Info */}
      <div className="mt-8 p-6 rounded-sm border border-white/5 bg-white/[0.02]">
        <h2 className="text-lg font-playfair text-white mb-2">Quick Info</h2>
        <div className="space-y-1 text-sm text-white/40 font-light">
          <p>Logged in as: <span className="text-white/60">{session?.user?.email}</span></p>
          <p>Role: <span className="text-accent">{session?.user?.role ?? "ADMIN"}</span></p>
        </div>
      </div>
    </div>
  );
}
