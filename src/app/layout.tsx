import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "SIMPLE PHONE — AI Phone Simplifier", description: "Make your phone friendly, not frightening. Giant buttons. Simple actions." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-white text-[#1A1A2E] font-sans text-[22px]">{children}</body></html>; }
