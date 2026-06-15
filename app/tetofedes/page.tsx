import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, ArrowRight, Calculator } from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Tetőfedés",
  description:
    "Professzionális tetőfedési munkák cserepeslemezzel, agyagcseréppel, palatetővel és bitumenes zsindellyel. Győr és Nyugat-Magyarország. Ingyenes felmérés.",
};

const types = [
  {
    name: "Cserepeslemez fedés",
    color: "#7DC243",
    description:
      "A cserepeslemez egyik legelterjedtebb tetőfedési anyag. Könnyű, tartós és számos színben kapható. Acélból vagy alumíniumból készül, és kiváló ellenállást biztosít az időjárás ellen.",
    price: "13 000 – 14 000 Ft/m²",
    pros: ["Könnyű anyag", "Gyors beépítés", "Hosszú élettartam", "Széles színválaszték"],
  },
  {
    name: "Agyagcserép fedés",
    color: "#29ABE2",
    description:
      "A hagyományos agyagcserép időtálló és esztétikus megjelenést ad az épületnek. Természetes anyag, kiváló hőszabályozó tulajdonságokkal és évtizedes tartóssággal.",
    price: "Egyedi árajánlat",
    pros: ["Természetes anyag", "Kiváló hőszabályozás", "Klasszikus megjelenés", "50+ év élettartam"],
  },
  {
    name: "Bitumenes zsindely",
    color: "#7DC243",
    description:
      "Rugalmas, könnyen alakítható fedőanyag, amely különösen összetett tetőformákon alkalmazható. Jó hang- és hőszigetelő tulajdonságokkal rendelkezik.",
    price: "8 000 – 10 000 Ft/m²",
    pros: ["Rugalmas anyag", "Összetett formákra is", "Jó szigetelés", "Kedvező ár"],
  },
  {
    name: "Palatető fedés",
    color: "#29ABE2",
    description:
      "A természetes pala prémium esztétikát és rendkívüli tartósságot biztosít. Exkluzív megjelenés, 100+ éves élettartam és természetes eredet.",
    price: "Egyedi árajánlat",
    pros: ["100+ év élettartam", "Prémium esztétika", "Természetes anyag", "Tűzálló"],
  },
];

const process = [
  {
    step: "01",
    title: "Ingyenes felmérés",
    desc: "Helyszíni látogatás, az épület és a tető állapotának felmérése. Szükséges anyagmennyiség kiszámítása.",
  },
  {
    step: "02",
    title: "Részletes árajánlat",
    desc: "Konkrét, tételes árajánlat elkészítése anyaggal és munkadíjjal együtt. Nincs rejtett költség.",
  },
  {
    step: "03",
    title: "Anyagbeszerzés",
    desc: "Osztrák és olasz gyártóktól beszerezzük a minőségi fedőanyagokat. Optimális ár-érték arány.",
  },
  {
    step: "04",
    title: "Kivitelezés",
    desc: "Tapasztalt szakembereink precízen elvégzik a tetőfedési munkákat a megállapodott határidőre.",
  },
  {
    step: "05",
    title: "Átadás és garancia",
    desc: "Munkánkra 5 év kivitelezési garanciát vállalunk. Átadás után is rendelkezésre állunk.",
  },
];

export default function TetofedesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Szolgáltatások", href: "/szolgaltatasok" },
          { label: "Tetőfedés" },
        ]}
        title="Tetőfedés"
        subtitle="Szolgáltatás"
        description="Teljeskörű tetőfedési munkák minden típusú fedőanyaggal. Anyagbeszerzéssel, kivitelezéssel és 5 év garanciával."
      />

      {/* Intro */}
      <section className="bg-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <h2
                className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-6 leading-none"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                MINŐSÉGI ANYAGOK,
                <br />
                <span className="text-[#7DC243]">TARTÓS MEGOLDÁSOK</span>
              </h2>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-6"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                1998 óta fektetünk be minőségi anyagokba és képzett
                szakemberekbe. Osztrák és olasz gyártók fedőanyagait
                alkalmazzuk, amelyek garantálják a hosszú élettartamot és az
                esztétikus megjelenést.
              </p>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-8"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Minden tetőfedési munkát teljeskörűen vállalunk: az anyagok
                beszerzésétől a helyszíni kivitelezésen át az átadásig. Állami
                felújítási támogatások igénylésében is segítünk.
              </p>
              <a href="tel:+36209959700" className="btn-brand">
                <Phone size={16} />
                Hívjon most
              </a>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Garantált minőség", value: "5 ÉV", color: "#7DC243" },
                  { label: "Tapasztalat", value: "25+ ÉV", color: "#29ABE2" },
                  { label: "Anyageredét", value: "AT + IT", color: "#7DC243" },
                  { label: "Fedett terület", value: "500+\nPROJEKT", color: "#29ABE2" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#F5F4F0] rounded-xl p-6 text-center border border-[#E0DFDB]"
                  >
                    <div
                      className="text-3xl font-black leading-none mb-2 whitespace-pre-line"
                      style={{ color: item.color, fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {item.value}
                    </div>
                    <div
                      className="text-[#4A4A4A] text-sm font-medium"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="bg-[#F5F4F0] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Fedőanyag típusok
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Mivel dolgozunk
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {types.map((type, i) => (
              <FadeIn key={type.name} delay={i * 0.08} direction="up">
                <div className="bg-white rounded-xl p-7 border border-[#E0DFDB] shadow-card hover:border-[#7DC243] hover:shadow-card-hover transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3
                      className="text-2xl font-black text-[#1A1A1A] uppercase"
                      style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {type.name}
                    </h3>
                    <span
                      className="text-sm font-bold px-3 py-1 rounded-full"
                      style={{
                        background: `${type.color}15`,
                        color: type.color,
                        fontFamily: "Barlow, sans-serif",
                      }}
                    >
                      {type.price}
                    </span>
                  </div>
                  <p
                    className="text-[#4A4A4A] text-sm leading-relaxed mb-5"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {type.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-2">
                    {type.pros.map((pro) => (
                      <li
                        key={pro}
                        className="flex items-center gap-2 text-sm text-[#4A4A4A]"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <CheckCircle size={13} style={{ color: type.color }} className="shrink-0" />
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
                Hogyan dolgozunk
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              A munkafolyamat
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {process.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.07} direction="up">
                <div className="relative">
                  <div
                    className="text-6xl font-black leading-none mb-4 opacity-20"
                    style={{ color: "#7DC243", fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {step.step}
                  </div>
                  <h3
                    className="text-lg font-black text-white uppercase tracking-wide mb-2"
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
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 right-0 w-4">
                      <ArrowRight size={14} className="text-[#7DC243] opacity-40" />
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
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
              Mennyibe kerülne az Ön teteje?
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/arkalkulator" className="btn-white">
                <Calculator size={16} />
                Árkalkulátor megnyitása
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
