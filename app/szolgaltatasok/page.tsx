import type { Metadata } from "next";
import Link from "next/link";
import {
  Home,
  Wrench,
  Hammer,
  Layers,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle,
  Phone,
  Calculator,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Szolgáltatások",
  description:
    "Tetőklinika teljes szolgáltatásportfóliója: tetőfedés, tetőjavítás, bádogos munkák, palatető felújítás, tető szigetelés Győrben és Nyugat-Magyarországon.",
};

const services = [
  {
    icon: Home,
    title: "Tetőfedés",
    slug: "tetofedes",
    color: "#7DC243",
    description:
      "Teljeskörű tetőfedési munkák cserepeslemezzel, agyagcseréppel, palatetővel és zsindellyel. Anyagbeszerzéssel és kivitelezéssel.",
    highlights: [
      "Cserepeslemez felrakása",
      "Agyagcserép fedés",
      "Bitumenes zsindely",
      "Palatető fedés",
    ],
    price: "8 000 Ft/m²-tól",
  },
  {
    icon: Wrench,
    title: "Tetőjavítás",
    slug: "tetojavitas",
    color: "#29ABE2",
    description:
      "Roncsolásmentes tetőfelújítás, csörgedező javítása, gerendacsere és cserepek pótlása. Diagnosztikától a kivitelezésig.",
    highlights: [
      "Roncsolásmentes felújítás",
      "Csörgedezés megszüntetése",
      "Gerendacsere",
      "Cserepek pótlása",
    ],
    price: "Egyedi árajánlat",
  },
  {
    icon: Hammer,
    title: "Bádogos munkák",
    slug: "badogos-munkak",
    color: "#7DC243",
    description:
      "Ereszcsatorna, lemeztető és szegőlemezek készítése és felszerelése. Acél, alumínium, réz és cink-titán anyagokból.",
    highlights: [
      "Ereszcsatorna rendszerek",
      "Lemeztető fedés",
      "Szegő és szemöldöklemezek",
      "Réz és cink-titán munkák",
    ],
    price: "13 000 Ft/m²-tól",
  },
  {
    icon: Layers,
    title: "Palatető felújítás",
    slug: "palateto-felujitas",
    color: "#29ABE2",
    description:
      "Régi palatető eltávolítása és cseréje modern, tartós fedőanyagra. Aszbesztmentes eljárással, teljes körű kivitelezéssel.",
    highlights: [
      "Pala eltávolítás",
      "Modern fedőanyag csere",
      "Aszbesztmentes kezelés",
      "Alátétfólia csere",
    ],
    price: "Egyedi árajánlat",
  },
  {
    icon: Zap,
    title: "Tető szigetelés",
    slug: "teto-szigeteles",
    color: "#7DC243",
    description:
      "Poliuretán habszigetelés 50-60%-os energiamegtakarítással. Minden tetőformára alkalmazható, gyors és tartós megoldás.",
    highlights: [
      "PU habszigetelés",
      "50-60% energia-megtakarítás",
      "Minden tetőformán alkalmazható",
      "Vízszigetelés is egyszerre",
    ],
    price: "Egyedi árajánlat",
  },
  {
    icon: Shield,
    title: "Magasnyomású tisztítás",
    slug: "kapcsolat",
    color: "#29ABE2",
    description:
      "Szakszerű tetőfelület tisztítás magasnyomású berendezéssel. Moha, alga és szennyeződések eltávolítása.",
    highlights: [
      "Magasnyomású mosás",
      "Moha és alga eltávolítás",
      "Bevonat kezelés",
      "Csatorna tisztítás",
    ],
    price: "3 000 Ft-tól",
  },
];

export default function SzolgaltatasokPage() {
  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Szolgáltatások" },
        ]}
        title="Szolgáltatásaink"
        subtitle="Amit kínálunk"
        description="Minden tetővel kapcsolatos feladatot elvégzünk az egyszerű javítástól a teljes fedéscseréig. Ingyenes felmérés és 5 év garancia."
      />

      {/* Services grid */}
      <section className="bg-white py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <FadeIn key={service.title} delay={i * 0.07} direction="up">
                  <div className="group border border-[#E0DFDB] rounded-xl p-8 hover:border-[#7DC243] hover:shadow-[0_8px_32px_rgba(125,194,67,0.10)] transition-all duration-300">
                    <div className="flex items-start gap-5 mb-6">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${service.color}15` }}
                      >
                        <Icon size={26} style={{ color: service.color }} />
                      </div>
                      <div>
                        <h2
                          className="text-3xl font-black text-[#1A1A1A] uppercase tracking-wide group-hover:text-[#7DC243] transition-colors"
                          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                        >
                          {service.title}
                        </h2>
                        <span
                          className="text-sm font-semibold"
                          style={{ color: service.color, fontFamily: "Barlow, sans-serif" }}
                        >
                          {service.price}
                        </span>
                      </div>
                    </div>
                    <p
                      className="text-[#4A4A4A] text-base leading-relaxed mb-6"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-2 mb-6">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm text-[#4A4A4A]"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          <CheckCircle
                            size={14}
                            style={{ color: service.color }}
                            className="shrink-0"
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold transition-colors"
                      style={{ color: service.color, fontFamily: "Barlow, sans-serif" }}
                    >
                      Részletes információ
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #5E9430 0%, #7DC243 100%)" }}
      >
        <div className="container-custom relative z-10 text-center">
          <FadeIn direction="up">
            <h2
              className="text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Mennyibe kerülne az Ön projektje?
            </h2>
            <p
              className="text-white/80 text-lg max-w-xl mx-auto mb-8"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Próbálja ki az árkalkulátorunkat – élőben frissülő becslés
              kattintgatás nélkül, pillanatok alatt.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/arkalkulator" className="btn-white">
                <Calculator size={18} />
                Árkalkulátor megnyitása
              </Link>
              <a href="tel:+36209959700" className="btn-white-outline">
                <Phone size={18} />
                +36/20 995-9700
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
