import type { Metadata } from "next";
// @ts-expect-error Next.js handles global CSS imports at runtime.
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: { default: "CS-Journey", template: "%s | CS-Journey" },
  description: "Eight chronicles from BS Computer Science through a 500-hour OJT.",
   openGraph: { type: "website", title: "CS-Journey", description: "From freshman C pointers to production software." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans"><Navbar /><main className="flex-1">{children}</main><Footer /></body>
    </html>
  );
}
