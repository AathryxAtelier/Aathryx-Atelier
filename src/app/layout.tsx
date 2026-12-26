import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import { CursorLight } from "@/components/cursor-light";
import { Header } from "@/components/header";
import { IntroProvider } from "@/components/intro";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

// The width axis is what lets headlines open and close.
const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    // Resolved against whichever page is being shown.
    url: "./",
  },
  twitter: { card: "summary_large_image" },
  // Lets search results use the large pictures, video previews and full answers.
  robots: { "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
};

export const viewport: Viewport = { themeColor: "#050505", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${anybody.variable} antialiased`}
    >
      <body>
        <noscript>
          <style>{`[data-intro]{display:none}`}</style>
        </noscript>
        <IntroProvider>
          <Header />
          <div id="content">{children}</div>
        </IntroProvider>
        <CursorLight />
      </body>
    </html>
  );
}
