import type { Metadata } from "next";
import { Baloo_2 } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-baloo" });

export const metadata: Metadata = {
  title: "Thanthrajnana | Learn by Building",
  description: "Visual coding courses for mobile apps, web development, IoT, Arduino, and robotics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={baloo.variable}><body>{children}</body></html>;
}
