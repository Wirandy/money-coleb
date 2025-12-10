import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import LightRays from "@/components/LightRays";

export const metadata: Metadata = {
  title: "Money Colab - Collaborative Financial Management",
  description: "A modern financial platform designed for couples, families, or partners. Manage shared finances transparently and collaboratively in one workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>


    </html>
  );
}
