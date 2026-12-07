import { SCHEMA } from "@/lib/schema";
import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import { JsonLd } from "./components/ui";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  verification: { google: "MqzHiCZCXJKHkb19QnG2JY9Pdd7Qg6e6cuakKehYG8A" },
  title: {
    default: "CPR Classes in Los Angeles | AHA CPR, BLS & First Aid | DRZ",
    template: "%s | DRZ Emergency Response Training",
  },
  description:
    "AHA CPR classes in Los Angeles County: CPR certification, BLS and first aid. Small hands-on classes, blended options and onsite team training. Book today.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    images: [{ url: "/images/hero.webp", width: 1600, height: 1067, alt: "Students practicing CPR on manikins" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b1b36",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} antialiased`}>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NWQZ35SM"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Reveal />
        <JsonLd data={SCHEMA.site} />
      </body>
    </html>
  );
}
