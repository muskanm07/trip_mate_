import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import DestinationCard from "@/src/components/DestinationCard";
import WhyTripmate from "@/src/components/WhyTripMate";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "TripMate | Plan Your Next Adventure",
  description: "Plan, organize and manage your trips with TripMate.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        <Hero/>
        <DestinationCard/>
        <WhyTripmate/>
        {children}</body>
    </html>
  );
}
