import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { profile } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.seo.siteUrl),
  title: {
    template: `%s — ${profile.name}`,
    default: `${profile.name} | Portfolio — Big Data & Cloud`,
  },
  description: profile.seo.description,
  keywords: profile.seo.keywords,
  authors: [{ name: profile.name, url: profile.seo.siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: profile.seo.siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} | Portfolio — Big Data & Cloud`,
    description: profile.seo.description,
    images: [{ url: profile.seo.ogImage, width: 1200, height: 630, alt: `${profile.name} — Portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Portfolio`,
    description: profile.seo.description,
    images: [profile.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen font-sans antialiased bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
        <Providers>
          <Navbar />
          <main id="main-content">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
