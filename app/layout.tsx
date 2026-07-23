import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Edoofa Audit", description: "Counselor conversation quality operations" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
