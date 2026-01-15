import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundVideo from "@/components/BackgroundVideo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cybersecurity Portfolio | Ethical Hacker & Pentester",
  description: "Portfolio of a Cybersecurity Professional specializing in Offensive Security, Pentesting, and Secure Development.",
  keywords: ["Cybersecurity", "Ethical Hacking", "Pentesting", "Red Team", "Software Development"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${firaCode.variable}`}>
        <BackgroundVideo />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
