import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";
import SessionProvider from "@/providers/SessionProvider";

export const dynamic = "force-dynamic";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "VS Heaven | Luxury Hotel & Resort",
  description: "Experience the epitome of luxury and comfort at VS Heaven Resort.",
};

import { auth } from "@/auth";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  return (
    <html lang="en" className="">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} font-inter antialiased bg-background text-foreground`}
      >
        <SessionProvider session={session}>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

