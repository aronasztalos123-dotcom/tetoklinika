import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, AlertTriangle, Wrench } from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Tetőjavítás",
  description:
    "Roncsolásmentes tetőjavítás és felújítás. Csörgedező, repedések, gerendacsere, cserepek pótlása. Győr és Nyugat-Magyarország. Ingyenes diagnosztika.",
};

const symptoms = [
  { icon: "💧", title: "Csörgedező", desc: "Beázás, vízfoltok a mennyezeten vagy falon." },
  { icon: "🌿", title: "Moha és alga", desc: "Megjelenő növényzet, amely károsítja a fedést." },
  { icon: "💨", title: "Hiányzó cserepek", desc: "Szél által elvitt, eltört vagy elcsúszott cserepek." },
  { icon: "❄️", title: "Jégkár", desc: "Fagy és jég által okozott törések, repedések." },
  { icon: "🔩", title: "Rozsdás elemek", desc: "Megrozsdásodott ereszcsatorna, szegőlemezek." },
  { icon: "🏗️", title: "Elöregedett fedés", desc: "Több évtizedes tető, amely felújításra szorul." },
];

const methods = [
  {
    title: "Roncsolásmentes felújítás",
    color: "#7DC243",
    description:
      "Modern technológiával a tetőt a cserép eltávolítása nélkül újítjuk fel. Ez gyorsabb, olcsóbb és kevesebb kellemetlenséggel jár.",
    benefits: ["Nincs cserép bontás", "Gyorsabb kivitelezés", "Alacsonyabb költség", "Kevesebb szemét"],
  },
  {
    title: "Teljes fedéscsere",
    color: "#29ABE2",
    description:
      "Súlyosan elöregedett tetőknél a teljes fedőanyag csere a legjobb megoldás. Új alátétfólia, lécezés és fedőanyag.",
    benefits: ["Teljesen megújuló tető", "Új alátétfólia", "Hosszú élettartam", "5 év garancia"],
  },
  {
    title: "Részleges javítás",
    color: "#7DC243",
    description:
      "Lokális károsodás esetén csak az érintett területet javítjuk. Gyors beavatkozás, minimális kiesési idővel.",
    benefits: ["Gyors kivitelezés", "Célzott javítás", "Költséghatékony", "Nincs felesleges munka"],
  },
];

export default function TetojavitasPage() {
  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Szolgáltatások", href: "/szolgaltatasok" },
          { label: "Tetőjavítás" },
        ]}
        title="Tetőjavítás"
        subtitle="Szolgáltatás"
        description="Roncsolásmentes tetőfelújítás és célzott javítások. Gyors beavatkozás, tartós megoldás, 5 év garancia."
        accentColor="blue"
      />

      {/* Warning signs */}
      <section className="bg-[#F5F4F0] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#29ABE2]" />
              <span
                className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Figyeljen a jelekre
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Mikor kell javítani?
            </h2>
            <p
              className="text-[#4A4A4A] text-base max-w-xl"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Ezek a jelek arra utalnak, hogy tetőjén javítás szükséges.
              Ne várja meg, míg komolyabb kár keletkezik!
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {symptoms.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.07} direction="up">
                <div className="bg-white rounded-xl p-6 border border-[#E0DFDB] shadow-card hover:border-[#29ABE2] hover:shadow-card-hover transition-all duration-200 flex items-start gap-4">
                  <span className="text-3xl leading-none">{s.icon}</span>
                  <div>
                    <h3
                      className="text-xl font-black text-[#1A1A1A] uppercase mb-2"
                      style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {s.title}
                    </h3>
                    <p
                      className="text-[#4A4A4A] text-sm"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="up" delay={0.3} className="mt-10">
            <div className="bg-white border border-[#E0DFDB] rounded-xl p-6 flex items-start gap-4">
              <AlertTriangle size={22} className="text-[#29ABE2] shrink-0 mt-0.5" />
              <div>
                <h4
                  className="font-black text-[#1A1A1A] uppercase text-lg mb-1"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  Ne várjon a javítással!
                </h4>
                <p
                  className="text-[#4A4A4A] text-sm"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  A kis beázások gyorsan nagyobb szerkezeti károkhoz vezethetnek. Korai beavatkozással
                  jelentős összegeket takaríthat meg. Hívjon most ingyenes diagnosztikáért!
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Methods */}
      <section className="bg-[#0F0F0F] py-20">
        <div className="container-custom">
          <FadeIn direction="up" className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Megoldásaink
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Javítási módszereink
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {methods.map((method, i) => (
              <FadeIn key={method.title} delay={i * 0.09} direction="up">
                <div
                  className="bg-[#1A1A1A] border border-[#303030] rounded-xl p-7 hover:border-[#7DC243] transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                    style={{ background: `${method.color}18` }}
                  >
                    <Wrench size={22} style={{ color: method.color }} />
                  </div>
                  <h3
                    className="text-2xl font-black text-white uppercase tracking-wide mb-3"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {method.title}
                  </h3>
                  <p
                    className="text-[#8A8A8A] text-sm leading-relaxed mb-5"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {method.description}
                  </p>
                  <ul className="space-y-2">
                    {method.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-[#9A9A9A]"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <CheckCircle size={13} style={{ color: method.color }} className="shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostics */}
      <section className="bg-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#29ABE2]" />
                <span
                  className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  Teljesen ingyenes
                </span>
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-6 leading-none"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                INGYENES
                <br />
                <span className="text-[#29ABE2]">DIAGNOSZTIKA</span>
              </h2>
              <p
                className="text-[#4A4A4A] text-base leading-relaxed mb-8"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Minden tetőjavítási munkát ingyenes helyszíni diagnosztikával
                kezdünk. Szakembereink felmérjük a kár mértékét, azonosítják a
                problémát és konkrét, tételes árajánlatot adnak – semmiféle
                kötelezettség nélkül.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+36209959700" className="btn-brand">
                  <Phone size={16} />
                  Hívjon most
                </a>
                <Link href="/kapcsolat" className="btn-brand-outline">
                  Online ajánlatkérés
                </Link>
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="space-y-4">
                {[
                  "Tünetleírás és fotó elemzés",
                  "Helyszíni szemle és mérés",
                  "A probléma pontos azonosítása",
                  "Szóbeli és írásbeli árajánlat",
                  "Garanciális feltételek ismertetése",
                ].map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 bg-[#F5F4F0] rounded-xl px-5 py-4 border border-[#E0DFDB]"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-black"
                      style={{ background: "#7DC243", color: "white", fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {i + 1}
                    </div>
                    <span
                      className="text-[#1A1A1A] text-sm font-medium"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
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
              Beázik a teteje?<br />Hívjon most!
            </h2>
            <a href="tel:+36209959700" className="btn-white">
              <Phone size={16} />
              +36/20 995-9700
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
