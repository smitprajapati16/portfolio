import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smitp.vercel.app"),
  title: "Smit Prajapati | Full Stack Developer",
  description: "Portfolio of Smit Prajapati, a Full Stack Developer building fast, reliable, production-grade software.",
  openGraph: {
    title: "Smit Prajapati | Full Stack Developer",
    description: "Portfolio of Smit Prajapati, a Full Stack Developer building fast, reliable, production-grade software.",
    url: "https://smitp.vercel.app",
    siteName: "Smit Prajapati Portfolio",
    images: [
      {
        url: "/about-image.png",
        width: 1200,
        height: 630,
        alt: "Smit Prajapati",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smit Prajapati | Full Stack Developer",
    description: "Portfolio of Smit Prajapati, a Full Stack Developer building fast, reliable, production-grade software.",
    images: ["/about-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>{children}</body>
    </html>
  );
}
