import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";

const SITE_URL = "https://s-karthikeyan-portfolio.vercel.app";
const TITLE = "Karthikeyan S. | Software Developer";
const DESCRIPTION =
  "Portfolio of Karthikeyan S., a Software Developer and B.E. Computer Science student from Salem building Java, MySQL backend systems, IoT prototypes, and modern web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Karthikeyan S",
    "Software Developer",
    "Java",
    "MySQL",
    "Web Development",
    "Portfolio",
    "Computer Science Student",
    "Salem",
  ],
  authors: [{ name: "Karthikeyan S." }],
  creator: "Karthikeyan S.",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Karthikeyan S. — Software Developer",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Karthikeyan S., Software Developer" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#F5F3EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
