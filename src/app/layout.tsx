import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { business } from "@/data/business";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${business.name} | 24/7 Plumbing & Drain Services Kuala Lumpur`,
    template: `%s | ${business.name}`,
  },
  description: `Professional drain unblocking, plumbing repairs, and high-pressure water jetting in Kuala Lumpur and Selangor. Contact ${business.name} for 24/7 emergency plumbing assistance.`,
  keywords: [
    "plumbing Kuala Lumpur",
    "drain unblocking Selangor",
    "blocked drain KL",
    "emergency plumber Malaysia",
    "high-pressure water jetting",
    business.name,
  ],
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
  openGraph: {
    title: `${business.name} | 24/7 Plumbing & Drain Services Kuala Lumpur`,
    description:
      "Professional drain unblocking, plumbing repairs, and high-pressure water jetting across Kuala Lumpur and Selangor.",
    locale: "en_MY",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-charcoal">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
