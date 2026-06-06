import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans-site",
  subsets: ["latin"],
  display: "swap",
});

const serif = Cormorant_Garamond({
  variable: "--font-serif-site",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Dr. Gillian O'Shea Brown | Author, Educator & Psychotherapist",
    template: "%s | Dr. Gillian O'Shea Brown",
  },
  description:
    "Premium personal-brand website for Dr. Gillian O'Shea Brown, author of Psyche's Awakening, complex trauma psychotherapist, educator, and speaker.",
  icons: {
    icon: [
      {
        url: "/assets/gillian-round.png",
        type: "image/png",
        sizes: "1200x1200",
      },
    ],
    apple: [
      {
        url: "/assets/gillian-round.png",
        type: "image/png",
        sizes: "1200x1200",
      },
    ],
  },
  openGraph: {
    title: "Dr. Gillian O'Shea Brown",
    description:
      "Author, educator, psychotherapist, and thought leader in complex trauma, psychology, mythology, and self-discovery.",
    images: ["/assets/psyches-awakening-book.png"],
    type: "website",
    url: site.domain,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
