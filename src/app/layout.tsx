import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/lib/content";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Farrukh Rasool | Full-stack engineer",
  description: site.description,
  openGraph: {
    title: "Farrukh Rasool | Full-stack engineer",
    description: site.description,
    url: site.url,
    siteName: "Farrukh Rasool",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farrukh Rasool | Full-stack engineer",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#07080f",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Full-stack engineer",
  worksFor: { "@type": "Organization", name: "Motive" },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: "Lahore University of Management Sciences",
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
