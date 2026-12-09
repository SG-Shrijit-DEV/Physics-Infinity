import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/shell/AppShell";
import { ServiceWorker } from "@/components/shell/ServiceWorker";


// No custom domain is required: the default is the GitHub Pages address, and
// NEXT_PUBLIC_SITE_URL overrides it the day a domain exists.
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://sg-shrijit-dev.github.io/Physics-Infinity";

export const metadata: Metadata = {
  title: {
    default: "Physics Infinity — From Class 10 to IPhO",
    template: "%s · Physics Infinity",
  },
  description:
    "One continuous physics journey — Class 10 to JEE Advanced, NSEP, INPhO, APhO and IPhO. Concept chapters, 12-stage learning ladders, 52,000+ graded problems, simulations, FPM mentored classes and a complete free library.",
  applicationName: "Physics Infinity",
  keywords: [
    "physics", "JEE Advanced", "JEE Main", "NSEP", "INPhO", "APhO", "IPhO",
    "olympiad physics", "class 10 physics", "class 11 physics", "class 12 physics",
    "Pathfinder", "Irodov", "FPM classes",
  ],
  authors: [{ name: "Physics Infinity" }],
  openGraph: {
    title: "Physics Infinity — From Class 10 to IPhO",
    description: "A complete physics learning universe. One chapter at a time, from first principles to olympiad mastery.",
    type: "website",
    siteName: "Physics Infinity",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Physics Infinity — From Class 10 to IPhO",
    description: "61 chapters, twelve stages each, from first principles to olympiad mastery.",
  },
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full grain">
        <AppShell>{children}</AppShell>
        <ServiceWorker />
      </body>
    </html>
  );
}
