import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Junaid ▫️ Portfolio",
    template: "%s | Junaid ▫️ Portfolio"
  },
  description: "A creative portfolio showcasing my work in web development, design, and projects.",
  keywords: ["portfolio", "web developer", "designer", "projects"],
  authors: [{ name: "Junaid" }],
  creator: "Junaid",
  themeColor: "#000000",
  openGraph: {
    title: "Junaid ▫️ Portfolio",
    description: "A creative portfolio showcasing my work in web development, design, and projects.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

              <Navbar />
               <div className="h-18"></div> 
        {children}
        <Footer/>
      </body>
    </html>
  );
}
