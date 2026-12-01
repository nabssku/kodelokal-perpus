import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perpus.kodelokal.store";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pustaka Lokal — Sistem Manajemen Perpustakaan KodeLokal",
    template: "%s · Pustaka Lokal",
  },
  description:
    "Katalog buku, peminjaman, pengembalian, anggota, dan denda dalam satu sistem perpustakaan yang rapi. Dibuat oleh KodeLokal.",
  keywords: [
    "sistem manajemen perpustakaan",
    "katalog buku",
    "peminjaman buku",
    "perpustakaan digital",
    "KodeLokal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Pustaka Lokal",
    title: "Pustaka Lokal — Perpustakaan yang rapi, dari katalog sampai denda",
    description:
      "Katalog, peminjaman, pengembalian, anggota, dan denda dalam satu sistem. Demo data nyata dari KodeLokal.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Pustaka Lokal oleh KodeLokal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pustaka Lokal — Sistem Manajemen Perpustakaan",
    description:
      "Katalog, peminjaman, pengembalian, anggota, dan denda dalam satu sistem.",
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/brand/icon-256.png", sizes: "256x256", type: "image/png" }],
    apple: [{ url: "/brand/apple-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#fafbfd",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Pustaka Lokal",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: siteUrl,
    description:
      "Sistem manajemen perpustakaan: katalog buku, peminjaman, pengembalian, anggota, dan denda.",
    publisher: {
      "@type": "Organization",
      name: "KodeLokal",
      url: "https://kodelokal.store",
      logo: `${siteUrl}/brand/icon-512.png`,
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
  };
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}