import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "EpicvinPremium — VIN Check & Vehicle History Report UK", template: "%s | EpicvinPremium" },
  description: "EpicvinPremium vehicle history reports for UK registered owners. Check a car by VIN or REG number before you buy: odometer, accidents, owners, recalls and more. Premium report £55.",
  openGraph: {
    title: "EpicvinPremium — VIN Check & Vehicle History Report UK",
    description: "Get a full vehicle history report by VIN or REG number. Premium report £55.",
    siteName: "EpicvinPremium",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
