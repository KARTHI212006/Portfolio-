import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const SITE_URL = "https://s-karthikeyan-portfolio.vercel.app";
const TITLE = "Karthikeyan S. — Software Developer";
const DESCRIPTION =
  "Portfolio of Karthikeyan S., a Software Developer and final-year B.E. Computer Science student from Salem, Tamil Nadu. Projects in Java, React and IoT. Open to internships and entry-level roles.";

// Geist, self-hosted and subset to Latin (≈24 kB + 19 kB instead of ≈140 kB).
// Only the sans face is preloaded — it renders the hero (LCP); mono loads after.
const geistSans = localFont({
  src: "./fonts/geist-sans-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
});
const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Karthikeyan S", "Software Developer", "Portfolio", "Computer Science", "Java", "React", "Salem"],
  authors: [{ name: "Karthikeyan S." }],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Karthikeyan S.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Karthikeyan S. — Software Developer" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.png"] },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0B0C0F",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karthikeyan S.",
  jobTitle: "Software Developer",
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Salem", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  sameAs: ["https://github.com/KARTHI212006", "https://www.linkedin.com/in/karthikeyan-s-467313382"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Enable hide-before-reveal styles only when JS runs and the user allows motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){if(!window.__motionReady)document.documentElement.classList.remove('js-motion')},3500)}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
