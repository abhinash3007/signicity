import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cities, site } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Brand Experiences. Built to be Seen.`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "brand activation agency",
    "event management",
    "exhibition stall fabrication",
    "retail branding",
    "POSM",
    "product display units",
    "corporate gifting",
    "awards and trophies",
    "trade marketing India",
    "event management company in India",
    "corporate event management Delhi",
    "corporate event management Bangalore",
    "corporate event management Mumbai",
    "exhibition stall fabrication Delhi",
    "BTL marketing agency India",
    "retail branding agency India",
  ],
  // Set GOOGLE_SITE_VERIFICATION to verify the site in Google Search Console.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport: Viewport = {
  themeColor: "#131418",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const socials = Object.values(site.social).filter(Boolean);

  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body className="font-sans">
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          // Local business details for Google search results.
          dangerouslySetInnerHTML={jsonLd({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${site.url}/#business`,
              image: `${site.url}/opengraph-image`,
              name: site.name,
              description: site.description,
              url: site.url,
              email: site.email,
              ...(site.phone ? { telephone: site.phone } : {}),
              address: {
                "@type": "PostalAddress",
                streetAddress: site.address.street,
                addressLocality: site.address.locality,
                addressRegion: site.address.region,
                postalCode: site.address.postalCode,
                addressCountry: site.address.country,
              },
              areaServed: [{ "@type": "Country", name: "India" }, ...cities.map((name) => ({ "@type": "Place", name }))],
              taxID: site.gstin,
              ...(socials.length ? { sameAs: socials } : {}),
            })}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
