import type { Metadata } from "next";
import { Inter_Tight, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OneHealth Plus | Affordable Health Plans for Individuals & Businesses",
  description:
    "Discover flexible health, dental, and vision coverage with OneHealth Plus. Tailored plans for entrepreneurs, employees, brokers, and individuals nationwide.",
  icons: {
    icon: "/images/favicon.png",
  },
  openGraph: {
    title: "OneHealth Plus | Affordable Health Plans for Individuals & Businesses",
    description:
      "Discover flexible health, dental, and vision coverage with OneHealth Plus. Tailored plans for entrepreneurs, employees, brokers, and individuals nationwide.",
    siteName: "OneHealth",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
