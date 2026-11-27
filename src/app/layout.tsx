import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";
import { OfflineBanner } from "@/components/OfflineBanner";
import { Footer } from "@/components/Footer";
import { AuthGuard } from "@/components/AuthGuard";

export const metadata: Metadata = {
  title: "Educast — A Living Timetable",
  description:
    "Lecture notifications that actually get read. A living timetable, like a printed railway schedule that breathes.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Educast",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F2EA",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="icon" href="/icons/icon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark transition-colors selection:bg-vermilion-light selection:text-vermilion">
        <OfflineBanner />
        <TopHeader />
        <main className="flex-1 pb-24">
          <AuthGuard>{children}</AuthGuard>
          <Footer />
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
