import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UI Library Demo - Web",
  description: "Demo application for test UI library (Web components)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
