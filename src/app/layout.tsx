import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gulf Opportunities — Premier GCC HSE Job Board, Certifications & Safety Toolkit",
    template: "%s | Gulf Opportunities",
  },
  description:
    "Gulf Opportunities (Find • Apply • Grow) — Premier GCC job board, NEBOSH/OSHA/IOSH/CSP certification directory, and safety engineering toolkit across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  icons: {
    icon: "/brand/logo-icon.svg",
  },
  openGraph: {
    type: "website",
    siteName: "Gulf Opportunities",
    title: "Gulf Opportunities — Find • Apply • Grow Across the GCC",
    description:
      "Verified tax-free HSE roles, accredited certification comparisons, and TRIR/LTIFR engineering calculators across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.",
    locale: "en_US",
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
      dir="ltr"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-[#F5F1E8] font-sans text-[#1E1E1C] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[8px] focus:bg-[#2F6BFF] px-4 py-2 text-sm font-semibold text-white"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
