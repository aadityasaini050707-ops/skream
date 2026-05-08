import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKREAM | AI-native learning arena",
  description:
    "Join the waitlist for SKREAM, a futuristic ed-tech platform for adaptive study paths, live cohort energy, and outcome dashboards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-black">{children}</body>
    </html>
  );
}
