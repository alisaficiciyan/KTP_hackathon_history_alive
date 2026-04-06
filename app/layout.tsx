import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "History Alive — Chat with History",
  description:
    "Learn history by chatting with AI versions of historical figures who guide you through their lives and times.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-parchment-50">
        {/* Decorative top border */}
        <div className="h-1 w-full bg-gradient-to-r from-parchment-300 via-parchment-500 to-parchment-300" />
        {children}
        {/* Decorative bottom border */}
        <div className="h-1 w-full bg-gradient-to-r from-parchment-300 via-parchment-500 to-parchment-300" />
      </body>
    </html>
  );
}
