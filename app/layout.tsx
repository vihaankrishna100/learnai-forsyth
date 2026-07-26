import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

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
  metadataBase: new URL("https://learnai-forsyth.vercel.app"),
  title: "LearnAI Forsyth — AI Education for Everyone",
  description:
    "Free AI education workshops for students and teachers, plus custom AI chatbots, dashboards, and automations built for Forsyth County businesses and nonprofits.",
  openGraph: {
    title: "LearnAI Forsyth — AI Education for Everyone",
    description:
      "Free AI workshops, plus custom AI tools built for Forsyth County businesses and nonprofits.",
    images: ["/logo-full.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LearnAI Forsyth — AI Education for Everyone",
    description:
      "Free AI workshops, plus custom AI tools built for Forsyth County businesses and nonprofits.",
    images: ["/logo-full.png"],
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
      className={`${jakarta.variable} ${sora.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col" style={{ background: "var(--background)", color: "var(--foreground)" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
