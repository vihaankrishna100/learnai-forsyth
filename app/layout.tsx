import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PageLoadMotion } from "@/components/PageLoadMotion";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LearnAI Forsyth | AI belongs to everyone",
    template: "%s | LearnAI Forsyth",
  },
  description:
    "Free, student-led AI education and real-world projects for students, teachers, nonprofits, and neighbors across Forsyth County, Georgia.",
  openGraph: {
    title: "LearnAI Forsyth | AI belongs to everyone",
    description:
      "Learn it. Build it. Pass it on. Free, practical AI education made in Forsyth County.",
    images: ["/brand/learn-ai-hero.png"],
    siteName: "LearnAI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LearnAI Forsyth | AI belongs to everyone",
    description:
      "Learn it. Build it. Pass it on. Free, practical AI education made in Forsyth County.",
    images: ["/brand/learn-ai-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <PageLoadMotion />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
