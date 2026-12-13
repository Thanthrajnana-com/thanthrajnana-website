import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thanthrajnana | Learn by Building",
  description: "Visual coding courses for mobile apps, web development, IoT, Arduino, and robotics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
