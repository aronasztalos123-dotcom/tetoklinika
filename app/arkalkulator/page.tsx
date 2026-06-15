import type { Metadata } from "next";
import Link from "next/link";
import { Info, Phone, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import KalkulatorClient from "@/components/KalkulatorClient";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Árkalkulátor | Tetőklinika – Kérjen személyre szabott árajánlatot",
  description:
    "Válaszoljon néhány gyors kérdésre a tetejéről, és kérjen személyre szabott árajánlatot pár kattintással – kötelezettség nélkül.",
  openGraph: {
    title: "Árkalkulátor | Tetőklinika",
    description:
      "Pár lépésben adja meg a tető adatait, mi pedig pontos, személyre szabott árajánlatot küldünk Önnek.",
    type: "website",
  },
};

export default function ArkalkulatorPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Főoldal", href: "/" }, { label: "Árkalkulátor" }]}
        subtitle="Pár kattintás, és kész is az ajánlatkérés"
        title="Árkalkulátor"
        description="Válaszoljon néhány gyors kérdésre a tetejéről – a forma, a méretek és a fedőanyag alapján mi elkészítjük az Önre szabott árajánlatot, és felvesszük Önnel a kapcsolatot."
        accentColor="green"
      />

      <section className="bg-[#F7F5F2] pt-10 pb-2">
        <div className="container-custom">
          <FadeIn>
            <div className="bg-[#FEF3C7] border border-[#FCD34D] rounded-xl px-6 py-4 flex gap-3 items-start">
              <Info size={18} className="text-[#92400E] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[#92400E] text-sm leading-relaxed">
                <strong>Fontos:</strong> Az itt megadott adatok alapján személyre szabott,
                kötelezettség nélküli árajánlatot küldünk a megadott elérhetőségére. A
                pontos összeget mindig a helyszíni felmérés után tudjuk megadni –{" "}
                <a href="tel:+36209959700" className="font-semibold underline">
                  +36/20 995-9700
                </a>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#F7F5F2] pt-8 pb-24">
        <div className="container-custom">
          <FadeIn>
            <KalkulatorClient />
          </FadeIn>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#1A1A1A] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(125,194,67,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container-custom relative z-10 text-center">
          <FadeIn direction="up">
            <h2
              className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-3"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Pontosabb számra van szüksége?
            </h2>
            <p className="text-[#9A9A9A] text-base max-w-xl mx-auto mb-8">
              Kiszállunk, megmérjük a tetőt, és pontos, írásos árajánlatot adunk –
              kötelezettség nélkül. Csak hívjon, vagy küldje el az adatait.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+36209959700" className="btn-brand">
                <Phone size={16} />
                +36/20 995-9700
              </a>
              <Link href="/kapcsolat" className="btn-white-outline">
                Helyszíni felmérést kérek
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
