import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, Hammer } from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Bádogos munkák",
  description:
    "Professzionális bádogos munkák: ereszcsatorna, lemeztető, szegőlemezek, szemöldökök. Acél, alumínium, réz és cink-titán anyagokból. Győr és Dunántúl.",
};

const materials = [
  {
    name: "Acél (festett/horganyzott)",
    color: "#7DC243",
    desc: "Széles körben alkalmazott, gazdaságos anyag. Számos színben kapható, tartós és könnyen megmunkálható.",
    lifetime: "20-30 év",
    cost: "Gazdaságos",
  },
  {
    name: "Alumínium",
    color: "#29ABE2",
    desc: "Könnyű, rozsdamentes anyag, amely különösen nedves éghajlaton előnyös. Önszínező felület, alacsony karbantartás.",
    lifetime: "40-50 év",
    cost: "Közepes",
  },
  {
    name: "Réz",
    color: "#7DC243",
    desc: "Prémium anyag, amely az idő múlásával patinás megjelenést kap. Önszínező, rendkívül tartós és esztétikus.",
    lifetime: "100+ év",
    cost: "Prémium",
  },
  {
    name: "Cink-titán",
    color: "#29ABE2",
    desc: "Modern, exkluzív anyag. Természetes szürke szín, kiváló korrózióállóság és hosszú élettartam.",
    lifetime: "80+ év",
    cost: "Prémium",
  },
];

const workTypes = [
  {
    name: "Ereszcsatorna",
    desc: "Csapadékvíz elvezetési rendszerek tervezése és kivitelezése. PVC, alumínium és réz ereszcsatornák.",
    points: ["Vízszintes ereszcsatorna", "Lefolyócsövek", "Sarkok és összekötők", "Rögzítő rendszerek"],
  },
  {
    name: "Lemeztető fedés",
    desc: "Lapos és alacsony hajlásszögű tetők fedése horganyzott acéllemezettel, aluminummal vagy rézzel.",
    points: ["Sík lemezes fedés", "Álló korc rendszer", "Kazettás rendszer", "Elhajlásos megoldások"],
  },
  {
    name: "Szegőlemezek",
    desc: "Tetőperem, falcsatlakozás és egyéb kritikus pontok tömítése és fedése szegőlemezekkel.",
    points: ["Tetőperem lezárás", "Falcsatlakozások", "Kémény körüli lemezek", "Tetőablak szegők"],
  },
  {
    name: "Szemöldök és szarufa lemezek",
    desc: "Karnisok, szemöldöklécek és szarufavégek bádogos megmunkálása és védelme.",
    points: ["Szemöldök lemezek", "Szarufavég takarók", "Karnislécek", "Légzőnyílás burkolatok"],
  },
];

export default function BadogosMunkakPage() {
  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Szolgáltatások", href: "/szolgaltatasok" },
          { label: "Bádogos munkák" },
        ]}
        title="Bádogos munkák"
        subtitle="Szolgáltatás"
        description="Ereszcsatorna, lemeztető és szegőlemezek tervezése és kivitelezése. Acéltól a prémium rézanyagokig."
        accentColor="green"
      />

      {/* Intro */}
      <section className="bg-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#7DC243]" />
                <span
                  className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  Bádogos szaktudás
                </span>
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-6 leading-none"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                PRECÍZ BÁDOGOS
                <br />
                <span className="text-[#7DC243]">MEGMUNKÁLÁS</span>
              </h2>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-6"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                A bádogos munkák a tetőfedés kritikus részét képezik: a
                rossz minőségű ereszcsatorna, szegőlemez vagy lemeztető
                súlyos vízkárhoz vezethet. Tapasztalt bádogosaink precízen
                dolgoznak, minden csatlakozást gondosan tömítenek.
              </p>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-8"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Rengeteg anyagból dolgozunk – a gazdaságos acéltól a prémium
                cink-titán és rézanyagokig. Segítünk megtalálni az Ön
                igényeinek és büdzséjének megfelelő megoldást.
              </p>
              <a href="tel:+36209959700" className="btn-brand">
                <Phone size={16} />
                Ingyenes árajánlat
              </a>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="relative bg-[#F5F4F0] rounded-2xl p-8 border border-[#E0DFDB]">
                <div className="flex items-center gap-3 mb-6">
                  <Hammer size={20} className="text-[#7DC243]" />
                  <span
                    className="text-[#1A1A1A] font-black uppercase text-xl"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    Miért fontos a bádogos munka?
                  </span>
                </div>
                <ul className="space-y-3">
                  {[
                    "Megakadályozza a víz behatolását",
                    "Védi a fa szerkezetet a rothadástól",
                    "Tárolja és elvezeti a csapadékvizet",
                    "Megakadályozza a jégcsap képződést",
                    "Megőrzi az épület értékét",
                    "Energetikailag is fontos hézagtömítés",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-sm text-[#4A4A4A]"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      <CheckCircle size={14} className="text-[#7DC243] shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Work types */}
      <section className="bg-[#0F0F0F] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Munka típusok
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Amit elvégzünk
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {workTypes.map((type, i) => (
              <FadeIn key={type.name} delay={i * 0.08} direction="up">
                <div className="bg-[#1A1A1A] border border-[#303030] rounded-xl p-7 hover:border-[#7DC243] transition-all duration-300">
                  <h3
                    className="text-2xl font-black text-white uppercase tracking-wide mb-3"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {type.name}
                  </h3>
                  <p
                    className="text-[#8A8A8A] text-sm leading-relaxed mb-5"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {type.desc}
                  </p>
                  <ul className="grid grid-cols-2 gap-2">
                    {type.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2 text-sm text-[#9A9A9A]"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <CheckCircle size={12} className="text-[#7DC243] shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="bg-[#F5F4F0] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#29ABE2]" />
              <span
                className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Anyagválaszték
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Anyagaink
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {materials.map((mat, i) => (
              <FadeIn key={mat.name} delay={i * 0.08} direction="up">
                <div className="bg-white rounded-xl p-6 border border-[#E0DFDB] shadow-card hover:shadow-card-hover hover:border-[#7DC243] transition-all duration-300">
                  <div
                    className="text-xs font-bold px-2 py-1 rounded-full inline-flex mb-4"
                    style={{ background: `${mat.color}15`, color: mat.color, fontFamily: "Barlow, sans-serif" }}
                  >
                    {mat.cost}
                  </div>
                  <h3
                    className="text-xl font-black text-[#1A1A1A] uppercase mb-2"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {mat.name}
                  </h3>
                  <p
                    className="text-[#4A4A4A] text-sm leading-relaxed mb-4"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {mat.desc}
                  </p>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: mat.color, fontFamily: "Barlow, sans-serif" }}
                  >
                    Élettartam: {mat.lifetime}
                  </div>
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
              Kérjen ingyenes árajánlatot!
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+36209959700" className="btn-white">
                <Phone size={16} />
                +36/20 995-9700
              </a>
              <Link href="/kapcsolat" className="btn-white-outline">
                Online ajánlatkérés
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
