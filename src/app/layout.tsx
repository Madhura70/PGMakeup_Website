import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Priyanka Ghule Makeup Studio | Bridal & Hair Artist in Pune",
  description: "Exquisite bridal makeup, engagement looks, and luxury hair artistry by Priyanka Ghule in Pune. Booking inquiries open for the 2026 wedding season.",
  keywords: [
    "Priyanka Ghule",
    "Makeup Artist Pune",
    "Bridal Makeup Pune",
    "Best Makeup Artist Pune",
    "Hairstylist Pune",
    "Priyanka Ghule Makeup Studio",
    "Engagement Makeup Pune",
    "Pune Bridal Artist"
  ],
  openGraph: {
    title: "Priyanka Ghule Makeup Studio | Bridal & Hair Artist in Pune",
    description: "Premium bridal makeup, engagement looks, and signature hair styling by Priyanka Ghule. Booking for 2026.",
    url: "https://priyankaghule.com",
    siteName: "Priyanka Ghule Makeup Studio",
    locale: "en_IN",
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
      className={`${inter.variable} ${playfair.variable} scroll-smooth antialiased`}
    >
      <body className="font-sans min-h-screen bg-[#0A0908] text-[#F5F2EB]">
        {children}
      </body>
    </html>
  );
}
