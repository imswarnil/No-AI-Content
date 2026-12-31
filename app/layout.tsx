import type { Metadata, Viewport } from "next";
import "./system.css";
import "./nac.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nac.imswarnil.com";
const TITLE = "NAC — No AI Content · the human-written badge for your site";
const DESCRIPTION =
  "NAC (No AI Content) is a free, open-source embeddable badge that lets authors declare their content is human-written — AI used only to refine, never to generate. Add the notary-style stamp to your blog and join a public, browsable roll of humans who still write by hand.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · NAC",
  },
  description: DESCRIPTION,
  applicationName: "NAC — No AI Content",
  keywords: [
    "no AI content",
    "human written badge",
    "AI-free content",
    "human-written blog",
    "content authenticity",
    "writing badge",
    "no AI widget",
    "human content certification",
  ],
  authors: [{ name: "Swarnil Singh" }],
  creator: "Swarnil Singh",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "NAC — No AI Content",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  category: "technology",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "NAC — No AI Content",
      alternateName: "NAC",
      applicationCategory: "WebApplication",
      operatingSystem: "Any (web)",
      description: DESCRIPTION,
      url: SITE_URL,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
    },
    {
      "@type": "WebSite",
      name: "NAC — No AI Content",
      alternateName: "NAC",
      url: SITE_URL,
      description: DESCRIPTION,
    },
    {
      "@type": "Organization",
      name: "NAC — No AI Content",
      alternateName: "NAC",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
    },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0e" },
  ],
};

/* Runs before the first paint. The page follows the reader's own setting by
   itself; this only puts back a choice made with the button in the bar. */
const THEME_SCRIPT =
  "try{var t=localStorage.getItem('nac_theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-sw-theme',t)}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script above may add an attribute the server did not send.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        <a className="sw-skip" href="#main">
          Skip to the page
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
