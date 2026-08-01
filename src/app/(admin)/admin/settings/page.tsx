import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/getUser";
import { ADMIN_EMAIL } from "@/lib/constants";
import { prisma } from "@/lib/prisma/client";
import { updateUserRole } from "./profile-actions";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, User } from "lucide-react";

export default async function AdminSettingsPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser || (currentUser.role !== "ADMIN" && currentUser.user.email !== ADMIN_EMAIL)) {
    redirect(currentUser ? "/" : "/signin");
  }

  const users = await prisma.profile.findMany({
    select: { id: true, email: true, role: true },
    orderBy: { email: "asc" },
  });

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
            Settings
          </span>
        </div>
        <h1 className="text-3xl font-playfair text-white">User Management</h1>
        <p className="text-white/40 mt-1 font-light">
          Assign admin roles and manage access
        </p>
      </div>

      <div className="rounded-sm border border-white/5 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-white/[0.04] border-b border-white/5 hover:bg-white/[0.04]">
              <TableHead className="text-white/60 font-medium">Email</TableHead>
              <TableHead className="text-white/60 font-medium">Role</TableHead>
              <TableHead className="text-white/60 font-medium text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users?.map((user) => (
              <TableRow key={user.id} className="border-white/5 hover:bg-white/[0.02] transition-colors">
                <TableCell className="font-medium text-white">{user.email}</TableCell>
                <TableCell>
                  {user.role === "ADMIN" ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium bg-accent/10 text-accent">
                      <Shield className="w-3 h-3" />
                      Admin
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium bg-white/5 text-white/40">
                      <User className="w-3 h-3" />
                      User
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  {user.role === "ADMIN" ? (
                    <form
                      action={async () => {
                        "use server";
                        await updateUserRole(user.id, "USER");
                      }}>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="bg-red-600/10 text-red-400 hover:bg-red-600/20 border-none text-xs">
                        Remove Admin
                      </Button>
                    </form>
                  ) : (
                    <form
                      action={async () => {
                        "use server";
                        await updateUserRole(user.id, "ADMIN");
                      }}>
                      <Button
                        size="sm"
                        className="bg-accent/10 text-accent hover:bg-accent/20 border-none text-xs">
                        Make Admin
                      </Button>
                    </form>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
