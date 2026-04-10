import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Webroom – Live Audio Rooms",
  description:
    "Webroom is a live audio room app. Join or host real-time audio sessions, use push-to-talk, and replay recordings — all in one place.",
  keywords: ["audio rooms", "live audio", "push-to-talk", "voice chat", "webroom"],
  openGraph: {
    title: "Webroom – Live Audio Rooms",
    description:
      "Join or host real-time audio sessions with Webroom. Available on Android.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0A0A0F] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
