import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/getUser";
import { ADMIN_EMAIL } from "@/lib/constants";
import { CalendarClock } from "lucide-react";

export default async function AdminBookingPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser || (currentUser.role !== "ADMIN" && currentUser.user.email !== ADMIN_EMAIL)) {
    redirect(currentUser ? "/" : "/signin");
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
            Manage
          </span>
        </div>
        <h1 className="text-3xl font-playfair text-white">Bookings</h1>
        <p className="text-white/40 mt-1 font-light">
          View and manage reservations
        </p>
      </div>

      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center mb-6">
          <CalendarClock className="w-8 h-8 text-white/20" />
        </div>
        <h2 className="text-xl font-playfair text-white mb-2">
          Coming Soon
        </h2>
        <p className="text-white/40 font-light max-w-sm">
          Booking management is currently under development. Check back
          soon for a full reservation dashboard.
        </p>
      </div>
    </div>
  );
}
