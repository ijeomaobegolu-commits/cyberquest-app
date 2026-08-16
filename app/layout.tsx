import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberQuest AI",
  description: "An interactive, gamified, AI-powered cybersecurity learning platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
