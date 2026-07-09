import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { MascotProvider } from "@/context/MascotContext";
import { Mascot } from "@/components/ui/Mascot";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kanishka Dubey | Software Engineer",
  description: "Portfolio of Kanishka Dubey - Full Stack Developer and AI Enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans bg-charcoal text-ivory antialiased min-h-screen flex flex-col custom-scrollbar">
        <MascotProvider>
          <Navigation />
          <main className="flex-grow">{children}</main>
          <Footer />
          <Mascot />
        </MascotProvider>
      </body>
    </html>
  );
}
