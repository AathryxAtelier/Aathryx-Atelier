import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import { CursorLight } from "@/components/cursor-light";
import { Header } from "@/components/header";
import { IntroProvider } from "@/components/intro";
import { site } from "@/data/site";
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
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.title}`,
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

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
          {children}
        </IntroProvider>
        <CursorLight />
      </body>
    </html>
  );
}
