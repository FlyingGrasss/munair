import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bodoni_Moda, Cormorant_Garamond, DM_Sans, DM_Serif_Display, Inter, Instrument_Serif, Libre_Baskerville, Manrope, Montserrat, Playfair_Display, Sora, Source_Sans_3, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import FontVariant from "@/components/FontVariant";
import SiteNav from "@/components/SiteNav";
import SmoothScroll from "@/components/SmoothScroll";
import { SOCIAL_IMAGE_PATH } from "@/lib/seo";
import { getPublicContent, publicSiteUrl } from "@/lib/site-settings";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Extra display/body pairs for the ?font= preview (see components/FontVariant.tsx).
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], display: "swap" });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], display: "swap" });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin", "latin-ext"], display: "swap" });
const baskerville = Libre_Baskerville({ variable: "--font-baskerville", subsets: ["latin", "latin-ext"], weight: ["400", "700"], display: "swap" });
const sourceSans = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin", "latin-ext"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin", "latin-ext"], display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  const siteUrl = publicSiteUrl(settings);
  const conference = settings.conference;
  const description = `${conference.sessionName}. Join MUNAIR in ${conference.location.city}, ${conference.location.country} in ${conference.dates}. ${conference.hashtag}`;
  const keywords = [
    conference.shortName,
    conference.brandName,
    conference.fullName,
    "MUN",
    "Model United Nations",
    "MUNAIR 2027",
    "Izmir MUN",
    "Turkey MUN",
    "aviation high school",
  ];

  return {
    metadataBase: new URL(siteUrl),
    applicationName: conference.displayName,
    title: {
      default: conference.displayName,
      template: `%s | ${conference.displayName}`,
    },
    description,
    keywords,
    alternates: { canonical: "/" },
    authors: [{ name: conference.organizer.name || conference.brandName }],
    creator: conference.organizer.name || conference.brandName,
    publisher: conference.organizer.name || conference.brandName,
    icons: {
      icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
      apple: [{ url: "/icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      title: `${conference.displayName} | ${conference.fullName}`,
      description,
      url: siteUrl,
      siteName: conference.displayName,
      images: [{ url: `${siteUrl}${SOCIAL_IMAGE_PATH}`, width: 640, height: 640, alt: `${conference.displayName} - ${conference.fullName}` }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${conference.displayName} | ${conference.fullName}`,
      description,
      images: [`${siteUrl}${SOCIAL_IMAGE_PATH}`],
    },
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: false },
    robots: { index: true, follow: true, nocache: false, googleBot: { index: true, follow: true, noimageindex: false } },
  };
}

export const viewport: Viewport = { themeColor: "#121D2F", colorScheme: "light dark" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { settings } = await getPublicContent();
  return (
    <html lang="en" className={`${manrope.variable} ${instrument.variable} ${dmSans.variable} ${dmSerif.variable} ${bodoni.variable} ${space.variable} ${playfair.variable} ${inter.variable} ${cormorant.variable} ${montserrat.variable} ${baskerville.variable} ${sourceSans.variable} ${sora.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
        <SmoothScroll>
          <FontVariant />
          <a className="skip-link" href="#main-content">Skip to content</a>
          <SiteNav enabled={settings.sections} />
          <main id="main-content">{children}</main>
          {settings.sections.contact && <Footer settings={settings} />}
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
