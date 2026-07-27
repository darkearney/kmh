import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { getOrganizationSchema, getLocalBusinessSchema } from "@kmh/lib/metadata";
import { CartProvider, CartDrawer } from "@/components/cart";
import "./globals.css";

// NOTE: On your local machine, replace this block with:
//
//   import { Inter, JetBrains_Mono } from "next/font/google";
//   const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
//   const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });
//
// Then add `${inter.variable} ${jetbrainsMono.variable}` to the <html> className.
// Google Fonts auto-downloads and self-hosts the font files at build time.

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default:
      "Cement Silos & Batching Plant Systems | Kearney Material Handling",
    template: "%s | Kearney Material Handling",
  },
  description:
    "Cement silos, batching plant systems & material handling equipment. Designed, fabricated & installed across Ireland and the UK. 30+ years of engineering expertise.",
  openGraph: {
    type: "website",
    locale: "en_IE",
    siteName: "Kearney Material Handling",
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
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getLocalBusinessSchema()),
          }}
        />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
