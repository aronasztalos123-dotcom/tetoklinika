import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, Zap, TrendingDown, Calculator } from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import StatCounter from "@/components/StatCounter";

export const metadata: Metadata = {
  title: "Tető szigetelés",
  description:
    "Poliuretán habszigetelés 50-60% energia-megtakarítással. Tető hő- és vízszigetelés minden tetőformán. Győr és Dunántúl. Ingyenes felmérés.",
};

const benefits = [
  {
    title: "50-60% energia-megtakarítás",
    desc: "A megfelelő tetőszigetelés drámai mértékben csökkenti a fűtési és hűtési költségeket.",
    icon: TrendingDown,
    color: "#7DC243",
  },
  {
    title: "Vízszigetelés is egyszerre",
    desc: "A PU hab tökéletes vízállóságot biztosít, megvédve az épületet a beázástól.",
    icon: Zap,
    color: "#29ABE2",
  },
  {
    title: "Minden tetőformára alkalmas",
    desc: "Lapos tető, hajlított felületek, összetett formák – a hab mindenhová befér.",
    icon: CheckCircle,
    color: "#7DC243",
  },
];

const types = [
  {
    name: "Poliuretán habszigetelés",
    color: "#7DC243",
    desc: "A leghatékonyabb tetőszigeteléstechnológia. A habot közvetlenül a tetőfelületre fújják, hézagmentesen tapad, kitölti a repedéseket és egyszerre hő- és vízszigetelő.",
    advantages: [
      "Hézagmentes bevonat",
      "Kiváló hőszigeteló érték",
      "Vízszigetelő is",
      "Hosszú élettartam (25+ év)",
      "Könnyű anyag",
      "Gyors kivitelezés",
    ],
    suitable: ["Lapos tető", "Magasabb hajlásszögű tető", "Összetett forma", "Bádogtető"],
  },
  {
    name: "Kőzetgyapot / Üveggyapot",
    color: "#29ABE2",
    desc: "Hagyományos, megbízható szigetelési anyag. A padlástérbe fektetve, vagy a keret közé kerülve kiváló hőszigetelést nyújt.",
    advantages: [
      "Kedvező ár",
      "Kiváló hangszigeteléS",
      "Tűzálló",
      "Páraáteresztő",
      "Könnyű beépítés",
      "Tartós megoldás",
    ],
    suitable: ["Padlástér szigetelés", "Járófelület alá", "Szarufák közé", "Egyszerű formák"],
  },
];

export default function TetoSzigetesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Szolgáltatások", href: "/szolgaltatasok" },
          { label: "Tető szigetelés" },
        ]}
        title="Tető szigetelés"
        subtitle="Szolgáltatás"
        description="Poliuretán habszigetelés és hagyományos szigetelési megoldások. 50-60% energia-megtakarítás, végleges vízmentesítés."
        accentColor="green"
      />

      {/* Stats impact */}
      <section className="bg-white py-16 border-b border-[#E0DFDB]">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-[#E0DFDB]">
            {[
              { value: 55, suffix: "%", label: "Átlagos energia-megtakarítás", color: "#7DC243" },
              { value: 25, suffix: "+ év", label: "PU hab élettartam", color: "#29ABE2" },
              { value: 100, suffix: "%", label: "Vízzáró felület", color: "#7DC243" },
              { value: 0, suffix: " hézag", label: "Teljesen hézagmentes", color: "#29ABE2" },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.08}>
                <div className="text-center px-4">
                  <div
                    className="text-4xl lg:text-5xl font-black leading-none mb-2"
                    style={{ color: stat.color, fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    <StatCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div
                    className="text-[#4A4A4A] text-sm font-medium"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {stat.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Main intro */}
      <section className="bg-[#F5F4F0] py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#7DC243]" />
                <span
                  className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  Energiamegtakarítás
                </span>
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-6 leading-none"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                A TETŐ A
                <br />
                <span className="text-[#7DC243]">LEGNAGYOBB HŐVESZTESÉG</span>
                <br />
                FORRÁSA
              </h2>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-6"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                A nem szigetelt vagy rosszul szigetelt tetők révén az épület
                hőenergiájának akár 30-40%-a elvész. A megfelelő
                tetőszigetelés az egyik leggyorsabban megtérülő beruházás.
              </p>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-8"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Poliuretán habszigetelésünkkel 50-60%-os energiamegtakarítást
                érhet el, ami évente tíz- vagy akár százezreket jelent a
                fűtési számlán. A beruházás általában 3-5 éven belül megtérül.
              </p>
              <a href="tel:+36209959700" className="btn-brand">
                <Phone size={16} />
                Hívjon most
              </a>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="space-y-5">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className="bg-white rounded-xl p-6 border border-[#E0DFDB] shadow-card flex items-start gap-5 hover:border-[#7DC243] hover:shadow-card-hover transition-all duration-300"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${benefit.color}15` }}
                      >
                        <Icon size={22} style={{ color: benefit.color }} />
                      </div>
                      <div>
                        <h3
                          className="text-xl font-black text-[#1A1A1A] uppercase mb-2"
                          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                        >
                          {benefit.title}
                        </h3>
                        <p
                          className="text-[#4A4A4A] text-sm"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          {benefit.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Insulation types */}
      <section className="bg-[#0F0F0F] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Technikák
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Szigetelési megoldások
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {types.map((type, i) => (
              <FadeIn key={type.name} delay={i * 0.1} direction="up">
                <div className="bg-[#1A1A1A] border border-[#303030] rounded-xl p-8 hover:border-[#7DC243] transition-all duration-300">
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-5"
                    style={{ background: `${type.color}18`, color: type.color, fontFamily: "Barlow, sans-serif" }}
                  >
                    <Zap size={12} />
                    {i === 0 ? "Ajánlott" : "Alternatíva"}
                  </div>
                  <h3
                    className="text-2xl font-black text-white uppercase mb-3"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {type.name}
                  </h3>
                  <p
                    className="text-[#8A8A8A] text-sm leading-relaxed mb-6"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {type.desc}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4
                        className="text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-3"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        Előnyök
                      </h4>
                      <ul className="space-y-2">
                        {type.advantages.map((a) => (
                          <li
                            key={a}
                            className="flex items-center gap-2 text-xs text-[#8A8A8A]"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            <CheckCircle size={11} style={{ color: type.color }} className="shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4
                        className="text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-3"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        Alkalmazható
                      </h4>
                      <ul className="space-y-2">
                        {type.suitable.map((s) => (
                          <li
                            key={s}
                            className="flex items-center gap-2 text-xs text-[#8A8A8A]"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            <div
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background: type.color }}
                            />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Support info */}
      <section className="bg-white py-20">
        <div className="container-custom">
          <FadeIn direction="up">
            <div className="bg-[#EDF7E0] border border-[#7DC243]/30 rounded-2xl p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-[2px] bg-[#7DC243]" />
                    <span
                      className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      Állami támogatás
                    </span>
                  </div>
                  <h2
                    className="text-4xl font-black text-[#1A1A1A] uppercase tracking-tight mb-4 leading-none"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    SEGÍTÜNK A CSOK ÉS
                    <br />
                    OTTHONFELÚJÍTÁSI
                    <br />
                    TÁMOGATÁSSAL
                  </h2>
                  <p
                    className="text-[#4A4A4A] text-base leading-relaxed"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    A tetőszigetelési munkák sok esetben állami felújítási
                    támogatásokból finanszírozhatók. Segítünk a pályázati anyag
                    összeállításában és az igénylési folyamatban.
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    "Falusi CSOK felújítási támogatás",
                    "Otthonfelújítási támogatás",
                    "Energiahatékonysági pályázatok",
                    "Teljes ügyintézési segítség",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 bg-white rounded-lg px-5 py-3 border border-[#7DC243]/20"
                    >
                      <CheckCircle size={16} className="text-[#7DC243] shrink-0" />
                      <span
                        className="text-[#1A1A1A] text-sm font-medium"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                  <div className="pt-4">
                    <a href="tel:+36209959700" className="btn-brand w-full justify-center">
                      <Phone size={16} />
                      Érdeklődjön most
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(135deg, #5E9430 0%, #7DC243 100%)" }}
      >
        <div className="container-custom text-center">
          <FadeIn direction="up">
            <h2
              className="text-5xl font-black text-white uppercase tracking-tight mb-6"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Csökkentse fűtési számláját!
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/arkalkulator" className="btn-white">
                <Calculator size={16} />
                Mennyit spórolna? Számoljon!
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
