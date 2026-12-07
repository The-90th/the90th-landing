import type { Metadata } from "next";
import { Cairo, Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://the90th.com"),
  title: "The 90th | منصة كرة القدم المتكاملة — حجز ملاعب، بطولات، أكاديميات، ومتجر رياضي",
  description:
    "منصة مصرية متكاملة تربط اللاعبين وأصحاب الملاعب ومنظمي البطولات والأكاديميات والمدربين وأولياء الأمور والتجار الرياضيين في تجربة منظمة وموثوقة.",
  keywords: [
    "حجز ملاعب",
    "كرة قدم مصر",
    "تنظيم بطولات",
    "أكاديميات كرة قدم",
    "متجر رياضي",
    "ملاعب خماسي",
    "ملاعب سباعي",
    "The 90th",
    "football pitch booking Egypt",
    "tournament management Egypt",
    "football academy Egypt",
    "football marketplace Egypt",
  ],
  alternates: {
    canonical: "/",
    languages: {
      ar: "/",
      en: "/",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "The 90th — Connected Football Ecosystem",
    description:
      "Pitch Discovery & Booking, Tournament Management, Football Academies, Friendly Matches, and Sports Marketplace in one platform.",
    url: "/",
    siteName: "The 90th",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/brand/the-90th-football-beyond-the-game-01.png",
        width: 1200,
        height: 630,
        alt: "The 90th — منظومة كرة القدم المتكاملة في مصر",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@the90th_app",
    creator: "@the90th_app",
    title: "The 90th | منصة كرة القدم المتكاملة",
    description:
      "كل كرة القدم المحلية في منصة واحدة — حجز ملاعب، بطولات، أكاديميات، وديات، ومتجر رياضي.",
    images: ["/brand/the-90th-football-beyond-the-game-01.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${montserrat.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
