import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import { business } from "@/lib/content";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  alternates: { canonical: "/" },
  title: {
    default: "Dhasu Event Organiser | DJ, Wedding & Event Production in Mumbai",
    template: "%s | Dhasu Event Organiser"
  },
  description: "Plan weddings, Sangeet nights, family celebrations and corporate events with Dhasu Event Organiser. DJ, sound, lighting and event production in Bhandup, Mulund and across Mumbai.",
  keywords: ["Dhasu Event Organiser", "DJ in Bhandup", "event organiser Bhandup West", "DJ in Mulund", "wedding event organiser Mumbai", "Sangeet DJ Mumbai", "sound and lighting rental Mumbai", "corporate event production Mumbai"],
  authors: [{ name: "Dhasu Event Organiser" }],
  creator: "Dhasu Event Organiser",
  publisher: "Dhasu Event Organiser",
  icons: { icon: "/favicon.svg" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Dhasu Event Organiser",
    title: "Dhasu Event Organiser | Make the Moment Matter",
    description: "DJ, sound, lighting and event production for weddings, family celebrations and corporate events across Mumbai.",
    url: siteUrl,
    images: [{ url: absoluteUrl("/og-image.svg"), width: 1200, height: 630, alt: "Dhasu Event Organiser — Make the moment matter" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhasu Event Organiser",
    description: "Event production, DJ, sound and lighting across Mumbai.",
    images: [absoluteUrl("/og-image.svg")]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d14"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: "DJ, sound, lighting and event organisation services for weddings, family celebrations, corporate and community events.",
    url: siteUrl,
    telephone: business.phoneDisplay.replace(/[^\d+]/g, ""),
    email: business.email,
    foundingDate: "2008",
    address: {
      "@type": "PostalAddress",
      streetAddress: "F/3, Ratnadeep Colony, Shastri Nagar, Off L.B.S. Marg, Bhandup West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400078",
      addressCountry: "IN"
    },
    areaServed: ["Bhandup", "Mulund", "Nahur", "Kanjurmarg", "Ghatkopar", "Thane", "Mumbai"],
    openingHours: "Mo-Su 09:00-20:00",
    priceRange: "₹₹",
    knowsAbout: ["Wedding event production", "DJ services", "Sound systems", "Event lighting", "Corporate events"]
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
