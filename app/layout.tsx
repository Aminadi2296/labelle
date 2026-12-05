import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/booking/BookingModal";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SITE_URL } from "@/lib/data";

const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], variable: "--font-instrument-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "La Belle Medspa | Botox, Fillers & Laser in Irvine, Tustin & Henderson",
  description: "Medical spa in Irvine, Tustin and Henderson, NV. Botox, fillers, RF microneedling, laser and plastic surgery. Book a free consultation.",
  openGraph: { title: "La Belle Medspa", description: "Book a free consultation online.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <BookingModal />
        </LanguageProvider>
      </body>
    </html>
  );
}
