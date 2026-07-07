import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The 3 Storey | Luxury Multi-Cuisine Restaurant & Fine Dining",
  description: "Three Floors. Three Experiences. One Destination. Experience the finest dining at The 3 Storey - Shudh Spicy, Khana Bistro, and The Rose Garden.",
  keywords: ["The 3 Storey", "luxury restaurant", "fine dining", "multi-cuisine restaurant", "Shudh Spicy", "Khana Bistro", "The Rose Garden"],
  authors: [{ name: "The 3 Storey" }],
  openGraph: {
    title: "The 3 Storey | Luxury Multi-Cuisine Restaurant",
    description: "Discover three unique dining experiences under one roof.",
    type: "website",
    locale: "en_US",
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
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-luxury-bg text-luxury-text selection:bg-gold selection:text-black">
        {children}
      </body>
    </html>
  );
}
