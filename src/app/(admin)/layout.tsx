import React from "react";
import Sidebar from "./admin/_components/Sidebar";
import { Toaster } from "sonner";
import type { Metadata } from "next";
import ScrollContainer from "@/components/ScrollContainer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "VS Heaven | Admin Panel",
  description: "Manage your VS Heaven hotel and resort.",
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen bg-background">
      <header className="fixed top-0 w-full h-16 bg-base-950/90 backdrop-blur-md z-50 border-b border-white/5 flex items-center px-6">
        <span className="text-accent font-playfair text-lg tracking-wide">
          VS Heaven
        </span>
        <span className="ml-2 text-white/30 text-xs uppercase tracking-[0.3em]">
          Admin
        </span>
      </header>
      <div className="flex h-full w-56 flex-col top-16 fixed inset-y-0 z-40">
        <Sidebar />
      </div>
      <ScrollContainer className="md:pl-56 pt-16 h-full">
        {children}
      </ScrollContainer>
      <Toaster richColors />
    </div>
  );
};

export default Layout;
