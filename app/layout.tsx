import type { Metadata } from "next";
import { site } from "../lib/site-config";
import "@fontsource-variable/inter";
import "./globals.css";

const title = `${site.name} | ${site.prototype} 2-Day Frontend & 2-Week MVP Development`;
const description = `Book a free 15–30 minute call. Test your idea with a ${site.prototype} frontend in 2 days and launch a full MVP in 2 weeks for ${site.range}.`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", images: ["/mountains.webp"] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/mountains.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
