import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mayra Ethnic — Luxury 3D Interactive Fashion Showroom | Indore",
  description:
    "Discover thoughtfully curated ethnic fashion where timeless Indian craftsmanship meets contemporary elegance. Interactive 3D showroom by Mayra Ethnic, Indore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#111418] text-[#F4F5F3] selection:bg-[#AAB4B8]/25 selection:text-[#F4F5F3]">
        {children}
      </body>
    </html>
  );
}
