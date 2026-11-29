import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: { default: "Rafael.dev // BSCS Log", template: "%s | Rafael.dev" },
  description: "Eight chronicles from BS Computer Science through a 486-hour OJT.",
  openGraph: { type: "website", title: "Rafael.dev // BSCS Log", description: "From freshman C pointers to production software." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans"><Navbar /><main className="flex-1">{children}</main><Footer /></body>
    </html>
  );
}
