import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/getUser";
import { ADMIN_EMAIL } from "@/lib/constants";
import { AddRoomForm } from "@/components/AddRoomForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function AddRoomPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser || (currentUser.role !== "ADMIN" && currentUser.user.email !== ADMIN_EMAIL)) {
    redirect(currentUser ? "/" : "/signin");
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/admin/rooms"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Rooms
          </Link>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
              Create
            </span>
          </div>
        </div>
        <h1 className="text-3xl font-playfair text-white">Add New Room</h1>
        <p className="text-white/40 mt-1 font-light">
          Fill in the details to add a new room to your property
        </p>
      </div>
      <AddRoomForm />
    </div>
  );
}
