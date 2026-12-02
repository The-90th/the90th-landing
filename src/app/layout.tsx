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
  title: "The 90th | منصة كرة القدم المتكاملة — حجز ملاعب، بطولات، وأكاديميات",
  description:
    "منصة مصرية متكاملة تربط اللاعبين وأصحاب الملاعب ومنظمي البطولات والأكاديميات والمدربين وأولياء الأمور في تجربة منظمة وموثوقة.",
  icons: {
    icon: "/brand/the-90th-badge-neon.png",
    apple: "/brand/the-90th-badge-neon.png",
  },
  openGraph: {
    title: "The 90th — Connected Football Ecosystem",
    description:
      "Pitch Discovery & Booking, Tournament Management, Football Academies, and Friendly Matches in one platform.",
    images: ["/brand/the-90th-stadium-hero.png"],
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
