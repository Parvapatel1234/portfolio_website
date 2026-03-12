import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parva Patel | AI/ML Engineer & Data Scientist",
  description: "Portfolio of Parva Patel, an AI/ML Engineer and Data Scientist specializing in intelligent solutions and deep learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground selection:bg-primary/30 min-h-screen flex flex-col font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
