import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, AlertTriangle, Layers, Calculator } from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Palatető felújítás",
  description:
    "Palatető felújítás és csere modern fedőanyagra. Aszbesztmentes eljárás, teljes körű kivitelezés. Győr és Nyugat-Magyarország. Ingyenes felmérés.",
};

const problems = [
  {
    icon: "⚠️",
    title: "Megöregedett pala",
    desc: "Az évtizedes pala törékennyé válik, veszít vízállóságából és esztétikai értékéből.",
  },
  {
    icon: "🦠",
    title: "Moha és alga",
    desc: "A nedves pala felszínen megtelepedő növényzet gyorsítja a leromlást.",
  },
  {
    icon: "☠️",
    title: "Aszbeszt tartalom",
    desc: "A régebbi palatetők aszbeszt tartalmú anyagból készültek, ami egészségügyi kockázatot jelent.",
  },
  {
    icon: "💧",
    title: "Szivárgás, beázás",
    desc: "A törött vagy elmozdult palák révén víz juthat az épület szerkezetébe.",
  },
];

const process = [
  {
    num: "01",
    title: "Ingyenes helyszíni felmérés",
    desc: "Felmérjük a tető állapotát, meghatározzuk az optimális megoldást és elkészítjük az árajánlatot.",
  },
  {
    num: "02",
    title: "Aszbeszt vizsgálat és kezelés",
    desc: "Ha szükséges, aszbeszt vizsgálatot és biztonságos, hatósági engedéllyel végzett eltávolítást végzünk.",
  },
  {
    num: "03",
    title: "Pala eltávolítás",
    desc: "A régi fedőanyagot körültekintően eltávolítjuk, a fa szerkezetet megvizsgáljuk és szükség esetén javítjuk.",
  },
  {
    num: "04",
    title: "Alátétfólia és lécezés",
    desc: "Új páraáteresztő alátétfóliát és lécezést fektetünk, ami megvédi a fa szerkezetet.",
  },
  {
    num: "05",
    title: "Új fedőanyag felrakása",
    desc: "Az Ön igényeinek megfelelő modern fedőanyagot fektetünk – cserepeslemez, cserép vagy zsindely.",
  },
  {
    num: "06",
    title: "Átadás és garancia",
    desc: "A munkát 5 év garanciával adjuk át. Dokumentálás és szükség esetén támogatásigénylés.",
  },
];

const alternatives = [
  {
    name: "Cserepeslemez",
    pros: ["Kedvező ár", "Gyors beépítés", "Modern megjelenés"],
    price: "13 000–14 000 Ft/m²",
    color: "#7DC243",
  },
  {
    name: "Agyagcserép",
    pros: ["Hagyományos esztétika", "Természetes anyag", "Hosszú élettartam"],
    price: "Egyedi árajánlat",
    color: "#29ABE2",
  },
  {
    name: "Bitumenes zsindely",
    pros: ["Rugalmas megoldás", "Jó hang és hőszigetelés", "Bonyolult formákra is"],
    price: "8 000–10 000 Ft/m²",
    color: "#7DC243",
  },
];

export default function PalatetoFelujitasPage() {
  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Szolgáltatások", href: "/szolgaltatasok" },
          { label: "Palatető felújítás" },
        ]}
        title="Palatető felújítás"
        subtitle="Szolgáltatás"
        description="Régi palatető csere modern fedőanyagra. Aszbesztmentes kezeléssel, teljes körű kivitelezéssel, 5 év garanciával."
        accentColor="blue"
      />

      {/* Why renovate */}
      <section className="bg-[#F5F4F0] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#29ABE2]" />
              <span
                className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                A problémák
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Miért cseréljük a palatetőt?
            </h2>
            <p
              className="text-[#4A4A4A] text-base max-w-xl"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              A palatető egykor elterjedt fedőanyag volt, de ma már számos
              problémával jár – különösen az aszbeszt tartalmú palák esetén.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {problems.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.07} direction="up">
                <div className="bg-white rounded-xl p-6 border border-[#E0DFDB] shadow-card flex items-start gap-4">
                  <span className="text-3xl leading-none">{p.icon}</span>
                  <div>
                    <h3
                      className="text-xl font-black text-[#1A1A1A] uppercase mb-2"
                      style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {p.title}
                    </h3>
                    <p
                      className="text-[#4A4A4A] text-sm"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="up" delay={0.2}>
            <div className="bg-white border-l-4 border-[#29ABE2] rounded-xl p-6 flex items-start gap-4">
              <AlertTriangle size={22} className="text-[#29ABE2] shrink-0 mt-0.5" />
              <div>
                <h4
                  className="font-black text-[#1A1A1A] uppercase text-xl mb-2"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  Aszbeszt tartalmú pala
                </h4>
                <p
                  className="text-[#4A4A4A] text-sm leading-relaxed"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  A 1980 előtt épített házak palája nagy valószínűséggel aszbeszt tartalmú. Ez egészségügyi
                  kockázatot jelent, és törvény kötelezi az épület tulajdonosait a biztonságos
                  eltávolításra. Mi hatósági engedéllyel, szakszerűen végezzük az aszbesztes palák eltávolítását.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Alternatives */}
      <section className="bg-white py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Modern alternatívák
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Mivel cserlük le?
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {alternatives.map((alt, i) => (
              <FadeIn key={alt.name} delay={i * 0.09} direction="up">
                <div className="border border-[#E0DFDB] rounded-xl p-7 hover:border-[#7DC243] hover:shadow-card-hover transition-all duration-300">
                  <div
                    className="w-10 h-10 rounded-lg mb-5 flex items-center justify-center"
                    style={{ background: `${alt.color}15` }}
                  >
                    <Layers size={20} style={{ color: alt.color }} />
                  </div>
                  <h3
                    className="text-2xl font-black text-[#1A1A1A] uppercase mb-2"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {alt.name}
                  </h3>
                  <div
                    className="text-sm font-bold mb-5"
                    style={{ color: alt.color, fontFamily: "Barlow, sans-serif" }}
                  >
                    {alt.price}
                  </div>
                  <ul className="space-y-2">
                    {alt.pros.map((pro) => (
                      <li
                        key={pro}
                        className="flex items-center gap-2 text-sm text-[#4A4A4A]"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <CheckCircle size={13} style={{ color: alt.color }} className="shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#0F0F0F] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Munkafolyamat
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Hogyan dolgozunk
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.08} direction="up">
                <div className="bg-[#1A1A1A] border border-[#303030] rounded-xl p-6 hover:border-[#7DC243] transition-colors duration-300">
                  <div
                    className="text-5xl font-black opacity-20 mb-3 leading-none"
                    style={{ color: "#7DC243", fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {step.num}
                  </div>
                  <h3
                    className="text-xl font-black text-white uppercase mb-3"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-[#8A8A8A] text-sm leading-relaxed"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(135deg, #1A8CBD 0%, #29ABE2 100%)" }}
      >
        <div className="container-custom text-center">
          <FadeIn direction="up">
            <h2
              className="text-5xl font-black text-white uppercase tracking-tight mb-6"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Palatetőjének ideje lejárt?
            </h2>
            <p
              className="text-white/80 text-lg max-w-lg mx-auto mb-8"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Nézze meg, mennyibe kerülne a csere modern fedőanyagra – és
              segítünk az állami támogatások igénylésében is.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/arkalkulator" className="btn-white">
                <Calculator size={16} />
                Csere árának kiszámítása
              </Link>
              <a href="tel:+36209959700" className="btn-white-outline">
                <Phone size={16} />
                +36/20 995-9700
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
