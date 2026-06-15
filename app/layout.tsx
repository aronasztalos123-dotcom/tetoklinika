import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Tetőklinika | Professzionális tetőfedés és tetőjavítás Győrben",
    template: "%s | Tetőklinika",
  },
  description:
    "Professzionális tetőfedés, tetőjavítás és bádogos munkák Nyugat-Magyarországon. GRUDA-BAU Kft. – 25+ év tapasztalat, 5 év garancia, ingyenes felmérés. Hívjon: +36/20 995-9700",
  keywords: [
    "tetőfedés", "tetőjavítás", "bádogos", "Győr", "tetőfelújítás",
    "palatető", "lemeztető", "tető szigetelés", "cserepeslemez",
    "Győr-Moson-Sopron", "GRUDA-BAU"
  ],
  openGraph: {
    type: "website",
    locale: "hu_HU",
    title: "Tetőklinika | Professzionális tetőfedés Győrben",
    description:
      "25+ év tapasztalat, 5 év garancia, ingyenes helyszíni felmérés. Tetőfedés, tetőjavítás, bádogos munkák Nyugat-Magyarországon.",
    siteName: "Tetőklinika",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RoofingContractor",
              name: "Tetőklinika – GRUDA-BAU Kft.",
              legalName: "GRUDA-BAU Kft.",
              foundingDate: "1998",
              description:
                "Professzionális tetőfedés, tetőjavítás és bádogos munkák Nyugat-Magyarországon és Szlovákiában.",
              telephone: "+36209959700",
              email: "tetoklinika@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Bajcsy-Zsilinszky u. 59. fszt.",
                addressLocality: "Győr",
                postalCode: "9022",
                addressRegion: "Győr-Moson-Sopron",
                addressCountry: "HU",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 47.6875,
                longitude: 17.6504,
              },
              priceRange: "$$",
              areaServed: [
                "Győr-Moson-Sopron",
                "Vas",
                "Zala",
                "Somogy",
                "Veszprém",
                "Fejér",
                "Komárom-Esztergom",
                "Pest",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
