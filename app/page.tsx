"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Wrench,
  Home,
  Layers,
  Calculator,
  Grid3x3,
  Droplets,
  Trash2,
  FileCheck,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import StatCounter from "@/components/StatCounter";
import ServiceDetail from "@/components/ServiceDetail";
import PartnerMarquee from "@/components/PartnerMarquee";
import ReferenceGallery from "@/components/ReferenceGallery";
import Faq from "@/components/Faq";

const stats = [
  { value: 25, suffix: "+", label: "Év tapasztalat", sub: "1998 óta" },
  { value: 5, suffix: " év", label: "Garancia", sub: "Kivitelezésre" },
  { value: 500, suffix: "+", label: "Elvégzett projekt", sub: "Dunántúlon" },
  { value: 8, suffix: " megye", label: "Munkaterület", sub: "+ Szlovákia" },
];

const heroStats = [
  { value: "1998", label: "óta a szakmában" },
  { value: "5 év", label: "garancia" },
  { value: "Ingyenes", label: "helyszínfelmérés" },
  { value: "24–48 h", label: "árajánlat" },
];

const introAside = [
  {
    icon: Trash2,
    title: "Hulladékelszállítás",
    description:
      "Igény esetén elvégezzük a munka során keletkező hulladék teljes körű eltakarítását és elszállítását.",
  },
  {
    icon: FileCheck,
    title: "Pályázati ügyintézés",
    description:
      "Az állami felújítási támogatások igénylésének teljes folyamatában segítjük ügyfeleinket.",
  },
  {
    icon: Shield,
    title: "Garancia",
    description: "Munkánkra minden esetben 5 év kivitelezési garanciát vállalunk.",
  },
];

const benefits = [
  "Ingyenes helyszíni felmérés és árajánlat",
  "Osztrák és olasz minőségi anyagok",
  "5 év kivitelezési garancia",
  "Roncsolásmentes felújítási technikák",
  "Állami felújítási támogatások intézése",
  "Anyagbeszerzés és költségoptimalizálás",
  "25+ év szakmai tapasztalat",
  "Teljeskörű kivitelezés anyaggal együtt",
];

const counties = [
  "Győr-Moson-Sopron",
  "Vas megye",
  "Zala megye",
  "Veszprém megye",
  "Somogy megye",
  "Fejér megye",
  "Komárom-Esztergom",
  "Pest megye",
  "Szlovákia (2009 óta)",
];


export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-[#0F0F0F] text-white overflow-hidden">
        {/* Solid base so the photo panel blends seamlessly into the dark field */}
        <div className="absolute inset-0 bg-[#0F0F0F]" />

        {/* Background photo, bleeding from the right, with its own gradient overlays */}
        <div className="absolute inset-0 lg:left-[34%] opacity-45 lg:opacity-100">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/hatter.png')", backgroundPosition: "center 38%" }}
          />
          {/* Horizontal gradient for legibility – starts fully opaque to match the dark field on its left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #0F0F0F 0%, rgba(15,15,15,.88) 22%, rgba(15,15,15,.25) 60%, rgba(15,15,15,.45) 100%)",
            }}
          />
          {/* Vertical gradient to anchor the photo into the page */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,15,15,.55) 0%, rgba(15,15,15,0) 30%, rgba(15,15,15,0) 55%, #0F0F0F 100%)",
            }}
          />
        </div>

        <div className="container-custom relative z-10 pt-32 pb-12 lg:pt-44 lg:pb-16">
          <div className="max-w-[640px]">
            {/* Promo pill with pulsing dot */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-2 text-[13px] font-semibold text-white/85 hover:border-[#7DC243]/60 hover:text-white transition-colors"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-[#7DC243] opacity-70 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-[#7DC243]" />
                </span>
                Elérhető támogatások, akár 6 millió Ft!
              </Link>
            </motion.div>

            <motion.div
              className="flex items-center gap-3 mb-7"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-8 h-[2px] bg-[#29ABE2]" />
              <span
                className="text-[#29ABE2] text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Tetőfedő és bádogos szakcég · 1998 óta
              </span>
            </motion.div>

            <motion.h1
              className="font-black uppercase text-white tracking-tight mb-6"
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "clamp(2.75rem, 6vw, 5.5rem)",
                lineHeight: 1.05,
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Tetőfedés,
              <br />
              tetőjavítás
            </motion.h1>

            <motion.p
              className="text-white/75 text-base lg:text-lg leading-relaxed mb-9 max-w-lg"
              style={{ fontFamily: "Barlow, sans-serif" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              Cserép- és palatetők kivitelezésével, régi tetők bontás nélküli
              felújításával foglalkozunk Nyugat-Magyarországon és
              Szlovákiában. Felkészült tetőfedő-bádogos szakembereink osztrák
              alapanyagokkal, precíz kivitelezéssel állnak rendelkezésre.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 mb-14"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
            >
              <Link href="/arkalkulator" className="btn-brand">
                Kipróbálom az árkalkulátort
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+36209959700"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded font-bold text-[15px] text-white border border-white/35 transition-all hover:border-white hover:-translate-y-0.5"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                <Phone size={16} />
                Hívás most
              </a>
            </motion.div>

            {/* Trust grid */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-5 border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.46 }}
            >
              {heroStats.map((s) => (
                <div key={s.label}>
                  <b
                    className="block text-xl font-black tracking-tight text-white"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {s.value}
                  </b>
                  <span
                    className="text-[11px] uppercase tracking-[0.14em] text-white/45"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Coverage area strip */}
        <div className="container-custom relative z-10 border-t border-white/10 py-5 flex flex-wrap gap-x-7 gap-y-1.5 items-baseline">
          <strong
            className="text-sm font-bold text-white tracking-wide"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            Cégünk a Dunántúli területeken tevékenykedik
          </strong>
          <p
            className="text-[12.5px] text-white/45 tracking-wide"
            style={{ fontFamily: "Barlow, sans-serif" }}
          >
            {counties.join(" · ")}
          </p>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <PartnerMarquee />

      {/* ── STATS BAR ── */}
      <section className="bg-white border-b border-[#E0DFDB]">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#E0DFDB]">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.08} direction="up">
                <div className="py-8 px-6 text-center">
                  <div
                    className="text-4xl lg:text-5xl font-black leading-none mb-1"
                    style={{
                      fontFamily: "Barlow Condensed, sans-serif",
                      color: i % 2 === 0 ? "#7DC243" : "#29ABE2",
                    }}
                  >
                    <StatCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div
                    className="text-[#1A1A1A] font-bold text-base"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {stat.label}
                  </div>
                  <div
                    className="text-[#8A8A8A] text-xs mt-0.5"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {stat.sub}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-custom">
          <FadeIn direction="up" className="max-w-3xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#29ABE2]" />
              <span
                className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Tetőfedés
              </span>
            </div>
            <h2
              className="text-4xl lg:text-6xl font-black text-[#1A1A1A] uppercase tracking-tight leading-[1.05]"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Ahány ház, annyiféle tető —
              <br />
              ahány tulajdonos, annyiféle prioritás
            </h2>
          </FadeIn>

          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-14 items-start">
            <FadeIn direction="left">
              <p
                className="text-[#1A1A1A] text-lg leading-relaxed mb-5"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                A funkcióját hosszútávon maradéktalanul ellátó tető
                elkészítése az átgondolt tervezésnél kezdődik, a megfelelő,
                jó minőségű, hosszú élettartamú alapanyagok kiválasztásánál
                folytatódik, és a gyakorlott szakemberek által
                lelkiismeretesen végzett kivitelezéssel fejeződik be.
              </p>
              <p
                className="text-[#4A4A4A] text-[15px] leading-relaxed"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Cégünk több mint 20 év szakmai tapasztalattal, elismert
                tetőfedő szakemberekkel áll ügyfelei rendelkezésére, legyen
                szó magánházról, társasházról vagy cégingatlanról. Vállaljuk
                régi és új kivitelezésű épületek teljes körű tetőfedési
                munkálatainak kivitelezését ingyenes helyszínfelméréssel,
                szaktanácsadással egybekötve. A tanácsadás során az ügyfél
                igényeit felmérve teszünk javaslatot a tetőfedés kapcsán,
                illetve optimalizáljuk a kivitelezés árát.
              </p>
            </FadeIn>

            <FadeIn
              direction="right"
              delay={0.1}
              className="grid gap-7 lg:border-l lg:border-[#E0DFDB] lg:pl-9"
            >
              {introAside.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title}>
                    <h4 className="flex items-center gap-2.5 mb-1.5">
                      <Icon size={16} className="text-[#29ABE2] shrink-0" />
                      <span
                        className="text-[15px] font-bold text-[#1A1A1A]"
                        style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                      >
                        {item.title}
                      </span>
                    </h4>
                    <p
                      className="text-sm text-[#8A8A8A] leading-relaxed"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── SERVICE DETAILS ── */}
      <ServiceDetail
        icon={Home}
        title="Cserepeslemez fedés"
        color="#7DC243"
        image="/refs/1_3.jpg"
        caption="Saját kivitelezés · Cserepeslemez fedés"
        bg="white"
        paragraphs={[
          "A cserepeslemez szerelése a hagyományos lemezekkel ellentétben jóval egyszerűbb, azonban így is komoly odafigyelést, precizitást követelő feladat. A technológia legnagyobb előnye, hogy bontás nélkül végezhető, könnyűszerkezetű, és a megrendelő bármilyen méretben, színben kérheti, klasszikus cserép mintázattal.",
        ]}
        specs={[
          { label: "Vastagság", value: "0,5 mm" },
          { label: "Hasznos szélesség", value: "1,1 m" },
          { label: "Lépéshossz", value: "35 cm" },
          { label: "Súly", value: "4 kg/m²" },
          { label: "Max. hosszúság", value: "6 m" },
          { label: "Festékréteg", value: "35 µm" },
          { label: "Léctávolság", value: "30–40 cm" },
          { label: "Élettartam", value: "30–40 év", highlight: true },
        ]}
        stepsTitle="Kivitelezés lépései"
        steps={[
          "Tető jó állapotának felmérése kellő ellenőrzéssel, esetleges javításokkal.",
          "Az anyag méretreszabása olyan jó minőségű szerszámokkal, melyek nem termelnek hőt – ellenkező esetben a gyári garancia érvényét veszti.",
          "Lécezés: a szarufa oldalfal felőli vágástól indítva, az elsőt a szarufa végéhez illesztve, majd a középponttól mérve egyenletesen 35 cm-enként.",
          "Tavaszi és őszi napokon jelentkező páralecsapódás miatt ajánlott a páraáteresztő fólia, hőszigetelt szerkezetnél elhagyható.",
          "A lemezek rögzítése előtt fel kell helyezni a csatornakampókat és az összes bádogos elemet (szegély, vápa, oromszegély stb.).",
          "A lemezek rögzítése 4,8 × 35 mm-es önfúró csavarokkal történik, m²-enként 6–9 db, a hullámvölgyekbe elhelyezve.",
          "Végül a lemezek felhelyezése után az egyéb kiegészítők (hófogók, külső szegélyek) szerelése következik.",
        ]}
        ctaHref="/tetofedes"
        ctaLabel="Tetőfedés részletei"
      />

      <ServiceDetail
        icon={Grid3x3}
        title="Cserépfedés"
        color="#29ABE2"
        image="/refs/2_1.jpg"
        caption="Saját kivitelezés · Cserépfedés"
        bg="light"
        flip
        paragraphs={[
          "A természetes alapanyagból készült, korszerű, égetett agyagcserép mutatós, hosszú élettartamú (40–50 év), és sokáig megtartja a színét. Masszív tetőszerkezetet igényel, 25 fok alatti hajlásszögnél nem alkalmazható.",
        ]}
        miniCards={[
          {
            title: "Hódfarkú cserép",
            items: [
              "Egyik oldala íves kiképzésű",
              "Sima vagy kismértékben bordázott",
              "Méret: 175 × 375 mm",
              "Vastagság: 11 mm",
            ],
          },
          {
            title: "Hornyolt cserép",
            items: [
              "Téglalap forma",
              "Méret: 400 × 210 mm",
              "Vastagság: 18 mm",
              "Natúr, vörös, vörösessárga, illetve mázolt kivitelben",
            ],
          },
        ]}
        callout="Nálunk a legkedvezőbb a cserép és pala elszállítás!"
        ctaHref="/tetofedes"
        ctaLabel="Tetőfedés részletei"
      />

      <ServiceDetail
        icon={Wrench}
        title="Cseréptető felújítás, bontás nélkül"
        color="#7DC243"
        image="/refs/3_2.jpg"
        caption="Saját kivitelezés · Cseréptető felújítás"
        bg="white"
        paragraphs={[
          "Hazánkban még ritkán alkalmazott technológia, ellentétben a nyugati országokkal, ahol már 40 éve bevált módszere a tetők (pala, cserép) bontás nélküli felújításának. Cégünket büszkeséggel tölti el, hogy az országban az elsők között sajátította el ezt a technológiát.",
        ]}
        stepsTitle="Kivitelezés lépései"
        steps={[
          "A cserép/pala átellenőrzése, esetleges pótlása vagy javítása, majd a tető teljes felületének magasnyomású mosása – ezzel megszabadítva a felszínt az évek alatt rárakódott szennyeződésektől, mohától. A tisztítást ajánlott 6 évente megismételni az állag megőrzése érdekében.",
          "Ezt követően alapozóréteg kerül felhordásra, majd a választott szín 2 rétegben – egy 190%-os rugalmasságú, impregnált anyag, mely jól ellenáll az UV-hatásoknak, vízlepergető és nyitott a páradiffúzióra.",
          "A tető ezáltal nemcsak új színt kap, de élettartama akár 20 évvel meghosszabbodik – mindezt a bontással és elszállítással járó költségek nélkül. Az eljárás jó állapotú cserép vagy pala esetén alkalmazható.",
        ]}
        ctaHref="/tetojavitas"
        ctaLabel="Tetőjavítás részletei"
      />

      <ServiceDetail
        icon={Layers}
        title="Palatető felújítás, bontás nélkül"
        color="#29ABE2"
        image="/refs/4_3.jpg"
        caption="Saját kivitelezés · Palatető felújítás"
        bg="light"
        flip
        paragraphs={[
          "Cégünk több fajta anyaggal is dolgozik: a 60-as évektől teret hódító, mindig megújuló osztrák Villas, illetve olasz anyagokkal (Italian Membran, Index). Ezeknél a tekercseknél magas minőségről és hosszú élettartamról (30–35 év) beszélhetünk, amit minőségtanúsítvánnyal is igazolunk.",
        ]}
        stepsTitle="Kivitelezés lépései"
        steps={[
          "Magasnyomású tisztítóval lemossuk a tető teljes felületét.",
          "Amíg visszaszárad a jelenlegi héjazat, körbe bádogszegélyt rögzítünk a csatorna és az utolsó sor pala találkozásánál.",
          "Porózusabb tetőknél kellősítést alkalmazunk a könnyebb tapadás érdekében.",
          "Minden esetben lekerülnek a kúpok a tökéletes fedés érdekében, ahol az anyagot mindkét oldalról átvezetjük, majd zárószegéllyel látjuk el – ez a hármas védelem.",
          "Az anyag lángolvasztással kerül felrögzítésre, fentről lefelé haladva, úgy hogy egymást 10 cm-es sávban fedik a tekercsek – ezzel érve el a tető teljes vízmentesítését.",
        ]}
        miniCards={[
          {
            title: "Fajtái",
            items: [
              "Mintás (hódfarkú, mélysejt, mediterrán/3D)",
              "Minta nélküli, homogén felület",
              "Színek: vörös, szürke, zöld, barna, mediterrán",
            ],
          },
          {
            title: "Amiért ajánljuk",
            items: [
              "Könnyű, nem terheli a tetőszerkezetet",
              "Jól ellenáll a jégnek, UV-állósága magas",
              "Rugalmas, üvegszál-erősítésű, jól bírja a hőingadozást",
              "Költségkímélő a bontásos felújításhoz képest",
            ],
          },
        ]}
        specs={[
          { label: "Vastagság", value: "4,5 mm" },
          { label: "Szélességi / hosszúsági méretek", value: "1 / 10 m" },
          { label: "Bitumen típusa", value: "elasztomer bitumen" },
          { label: "Hajlíthatóság", value: "−20 °C-on megfelel" },
          { label: "Hőállóság", value: "+100 °C-on megfelel" },
          { label: "Hordozóbetét anyaga", value: "üvegszövet" },
          { label: "Felső felület", value: "palaszórás" },
          { label: "Alsó felület", value: "polipropilén fólia", highlight: true },
        ]}
        ctaHref="/palateto-felujitas"
        ctaLabel="Palatető felújítás részletei"
      />

      <ServiceDetail
        icon={Shield}
        title="Lapostető szigetelés"
        color="#7DC243"
        image="/refs/5_3.jpg"
        caption="Saját kivitelezés · Lapostető szigetelés"
        bg="white"
        paragraphs={[
          "Az elöregedett lapostetők esetén gyakori jelenség, hogy szerkezetükbe víz kerül, és a felület hólyagosodni, beázni kezd. Felújítás során elsőként ezeket a hólyagosodásokat kell megszüntetni, kiszárítani a bennük felgyülemlett vizet, majd egységes, esztétikus felületet kialakítani.",
          "Az anyagban – mivel ezekre a tetőkre ritkán van rálátás – egyszínű vörös vagy szürke árnyalatot szoktunk ajánlani, figyelembe véve a tető környezeti adottságait és a megrendelő igényeit.",
        ]}
        stepsTitle="Vízszigetelés lépései"
        steps={[
          "A hólyagok kivágása, a kivágott részek kiegyenlítése, majd a tetőfelület perforálása.",
          "Az anyag attikára való felhúzása.",
          "Osztrák Villas anyaggal, 4,5 mm vastag, üvegszál fátyollal ellátott fedőréteg felrakása.",
          "Tetőszellőzők beépítése.",
        ]}
        miniCards={[
          {
            title: "Víz- és hőszigetelés társasházaknál",
            text: "Egyre többen kérik panelházak és lapostetős családi házak esetén: a hólyagok kivágása és perforálás után 10 cm lépésálló hőszigetelés (Nikecell), mechanikai dübelezés a szélszívás ellen, párazáró alsó réteg, majd Villas üvegszál-erősített záróréteg és tetőszellőzők beépítése zárja a folyamatot.",
          },
        ]}
        ctaHref="/teto-szigeteles"
        ctaLabel="Tető szigetelés részletei"
      />

      <ServiceDetail
        icon={Droplets}
        title="Utólagos tetőszigetelés habbal"
        color="#29ABE2"
        image="/refs/6_4.jpg"
        caption="Saját kivitelezés · Szórt habszigetelés"
        bg="light"
        flip
        paragraphs={[
          "Egészségügyi szempontból kedvező megoldás: a szórt poliuretán hab nem támogatja a penész és gomba kialakulását, így megelőzi az ezzel összefüggő allergiák és légúti panaszok kialakulását.",
        ]}
        checks={[
          "Könnyű, lágy uretán hab",
          "Maximális hő- és vízszigetelés",
          "Egyszerű, gyors kivitelezés",
          "Zajcsökkentő, hangszigetelő hatás",
          "50–60% megtakarítás mind fűtés, mind hűtés tekintetében",
          "Az épület élettartamát 30–35 évvel növeli",
          "Tetők és belső terek szigetelésére egyaránt alkalmazható",
        ]}
        miniCards={[
          {
            title: "Nyitott cellás hab",
            text: "A gyors ütemben táguló cellák levegővel telnek meg, térfogatuk akár a 100-szorosára nő. A nyitott szerkezet puha, szivacsszerű, légzáró tömítést alakít ki – a legjobb hőszigetelési és hangszigetelő tulajdonságokkal.",
          },
          {
            title: "Zárt cellás hab",
            text: "Lassabban táguló, kezdeti térfogatának mintegy 40-szeresére nő. Szoros cellaszerkezetének köszönhetően merevebb, sűrűbb habot ad, ami hő-, víz- és lépésálló, és növeli a szerkezeti integritást.",
          },
        ]}
        ctaHref="/teto-szigeteles"
        ctaLabel="Tető szigetelés részletei"
      />

      {/* ── REFERENCES GALLERY ── */}
      <ReferenceGallery />

      {/* ── WHY US ── */}
      <section className="bg-[#F5F4F0] py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <FadeIn direction="left">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-6 h-[2px] bg-[#7DC243]" />
                  <span
                    className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    Miért minket válasszon
                  </span>
                </div>
                <h2
                  className="text-5xl lg:text-6xl font-black text-[#1A1A1A] uppercase tracking-tight mb-6 leading-none"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  25 ÉV ALATT
                  <br />
                  <span className="text-[#7DC243]">MEGBÍZHATÓ</span>
                  <br />
                  PARTNERRÉ VÁLTUNK
                </h2>
                <p
                  className="text-[#4A4A4A] text-base leading-relaxed mb-8 max-w-lg"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  1998 óta dolgozunk Nyugat-Magyarország és Szlovákia
                  tetőfedési piacán. Osztrák és olasz anyagokkal, saját
                  szakemberekkel és 5 év garanciával biztosítjuk ügyfeleink
                  elégedettségét.
                </p>
                <a
                  href="tel:+36209959700"
                  className="btn-brand mb-8"
                >
                  <Phone size={16} />
                  Hívjon most
                </a>

                {/* Stats card */}
                <div className="relative rounded-xl overflow-hidden aspect-[16/9] shadow-card-hover bg-[#141414] border border-[#2A2A2A]">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(125,194,67,0.15) 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                    }}
                  />
                  <div className="absolute top-0 right-0 w-2/3 h-full pointer-events-none" style={{
                    background: "radial-gradient(ellipse at top right, rgba(125,194,67,0.10) 0%, transparent 65%)",
                  }} />
                  <div className="relative z-10 h-full flex flex-col justify-between p-6">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: "25+", label: "Év tapasztalat", color: "#7DC243" },
                        { value: "500+", label: "Elvégzett projekt", color: "#29ABE2" },
                        { value: "5 év", label: "Garancia", color: "#7DC243" },
                        { value: "8 megye", label: "Munkaterület", color: "#29ABE2" },
                      ].map((s) => (
                        <div key={s.label} className="bg-[#1A1A1A] rounded-lg px-4 py-3 border border-[#2A2A2A]">
                          <div
                            className="text-2xl font-black leading-none"
                            style={{ color: s.color, fontFamily: "Barlow Condensed, sans-serif" }}
                          >
                            {s.value}
                          </div>
                          <div
                            className="text-[#6A6A6A] text-xs mt-0.5"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#7DC243] animate-pulse" />
                      <span
                        className="text-white text-xs font-semibold"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        Saját kivitelező csapat
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right: Benefits */}
            <div>
              <div className="grid grid-cols-1 gap-3">
                {benefits.map((benefit, i) => (
                  <FadeIn key={benefit} delay={i * 0.06} direction="right">
                    <div className="flex items-center gap-4 bg-white rounded-lg px-5 py-4 border border-[#E0DFDB] shadow-card hover:border-[#7DC243] hover:shadow-card-hover transition-all duration-200">
                      <div className="w-6 h-6 rounded-full bg-[#EDF7E0] flex items-center justify-center shrink-0">
                        <CheckCircle size={14} className="text-[#7DC243]" />
                      </div>
                      <span
                        className="text-[#1A1A1A] text-sm font-medium"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        {benefit}
                      </span>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COVERAGE ── */}
      <section className="bg-[#0F0F0F] py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(41,171,226,0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#29ABE2]" />
                <span
                  className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  Ahol dolgozunk
                </span>
              </div>
              <h2
                className="text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6 leading-none"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                EGÉSZ
                <br />
                <span className="text-[#29ABE2]">DUNÁNTÚLON</span>
                <br />
                DOLGOZUNK
              </h2>
              <p
                className="text-[#8A8A8A] text-base leading-relaxed mb-8 max-w-md"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Győrből kiindulva lefedünk minden Dunántúli vármegyét. 2009
                óta Szlovákiában is vállalunk tetőmunkákat.
              </p>
              <Link href="/arkalkulator" className="btn-brand">
                Számolja ki, mennyibe kerülne
                <ArrowRight size={16} />
              </Link>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {counties.map((county, i) => (
                  <div
                    key={county}
                    className="flex items-center gap-2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-4 py-3 hover:border-[#29ABE2] transition-colors"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{
                        background: i < 4 ? "#7DC243" : "#29ABE2",
                      }}
                    />
                    <span
                      className="text-[#9A9A9A] text-sm"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {county}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── PRICING STRIP ── */}
      <section className="bg-white py-24">
        <div className="container-custom">
          <FadeIn direction="up" className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#7DC243]" />
              <span
                className="text-[#7DC243] text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Tájékoztató árak
              </span>
              <div className="w-6 h-[2px] bg-[#7DC243]" />
            </div>
            <h2
              className="text-5xl lg:text-6xl font-black text-[#1A1A1A] uppercase tracking-tight mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Áraink
            </h2>
            <p
              className="text-[#4A4A4A] text-base max-w-lg mx-auto mb-5"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Az alábbi árak tájékozódásra szolgálnak. Saját tetejére szabott
              becslést az árkalkulátorunkkal kaphat.
            </p>
            <Link
              href="/arkalkulator"
              className="inline-flex items-center gap-2 text-[#7DC243] font-semibold text-sm hover:text-[#5E9430] transition-colors"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              <Calculator size={15} />
              Saját becslés készítése
              <ArrowRight size={14} />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Bitumenes zsindely",
                price: "8 000 – 10 000",
                unit: "Ft/m²",
                color: "#7DC243",
                features: [
                  "Tartós fedőanyag",
                  "Könnyű beépítés",
                  "Széles színválaszték",
                ],
              },
              {
                name: "Cserepeslemez",
                price: "13 000 – 14 000",
                unit: "Ft/m²",
                color: "#29ABE2",
                featured: true,
                features: [
                  "Prémium minőség",
                  "Hosszú élettartam",
                  "Strapabíró anyag",
                ],
              },
              {
                name: "Magasnyomású tisztítás",
                price: "3 000+",
                unit: "Ft",
                color: "#7DC243",
                features: [
                  "Felülettől függő ár",
                  "Moha eltávolítás",
                  "Tartós kezelés",
                ],
              },
            ].map((pkg, i) => (
              <FadeIn key={pkg.name} delay={i * 0.1} direction="up">
                <div
                  className={`rounded-xl p-7 border-2 transition-all duration-300 hover:-translate-y-1 ${
                    pkg.featured
                      ? "border-[#29ABE2] bg-[#E0F5FD]/30 shadow-[0_8px_32px_rgba(41,171,226,0.15)]"
                      : "border-[#E0DFDB] bg-[#F5F4F0] hover:border-[#7DC243]"
                  }`}
                >
                  {pkg.featured && (
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4"
                      style={{
                        background: "#29ABE2",
                        color: "white",
                        fontFamily: "Barlow, sans-serif",
                      }}
                    >
                      Legnépszerűbb
                    </div>
                  )}
                  <h3
                    className="text-2xl font-black text-[#1A1A1A] uppercase tracking-wide mb-2"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span
                      className="text-3xl font-black"
                      style={{ color: pkg.color, fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className="text-[#8A8A8A] text-sm"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {pkg.unit}
                    </span>
                  </div>
                  <ul className="space-y-2.5 mb-6">
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-[#4A4A4A]"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <CheckCircle
                          size={14}
                          style={{ color: pkg.color }}
                          className="shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/kapcsolat"
                    className="btn-brand w-full justify-center text-center"
                    style={{
                      background: pkg.color,
                      borderColor: pkg.color,
                    }}
                  >
                    Árajánlat kérés
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn direction="up" delay={0.3} className="mt-8 text-center">
            <p
              className="text-[#8A8A8A] text-sm"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Az árak tájékoztató jellegűek, anyaggal együtt értendők. Pontos árajánlathoz hívjon minket!
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── FAQ ── */}
      <Faq />

      {/* ── CTA ── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #5E9430 0%, #7DC243 50%, #5E9430 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="container-custom relative z-10 text-center">
          <FadeIn direction="up">
            <p
              className="text-white/80 text-sm font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Tudja meg, mennyibe kerülne
            </p>
            <h2
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight mb-6 leading-none"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              SZÁMOLJA KI
              <br />
              A TETŐ ÁRÁT!
            </h2>
            <p
              className="text-white/80 text-lg max-w-xl mx-auto mb-10"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Próbálja ki az árkalkulátorunkat – élőben frissülő becslés,
              regisztráció nélkül. Pontosabb számhoz díjmentes felmérést is
              vállalunk.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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

      {/* ── CONTACT STRIP ── */}
      <section className="relative bg-[#1A1A1A] py-12 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover opacity-[0.13]"
          style={{
            backgroundImage: "url('/refs/1_12.jpg')",
            backgroundPosition: "center 30%",
            filter: "saturate(0.6)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #1A1A1A 0%, rgba(26,26,26,0.78) 50%, #1A1A1A 100%)",
          }}
        />
        <div className="container-custom relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {[
              {
                icon: Phone,
                label: "Telefon",
                value: "+36/20 995-9700",
                href: "tel:+36209959700",
                color: "#7DC243",
              },
              {
                icon: Mail,
                label: "Email",
                value: "tetoklinika@gmail.com",
                href: "mailto:tetoklinika@gmail.com",
                color: "#29ABE2",
              },
              {
                icon: MapPin,
                label: "Cím",
                value: "9022 Győr, Bajcsy-Zsilinszky u. 59.",
                href: null,
                color: "#7DC243",
              },
              {
                icon: Clock,
                label: "Nyitvatartás",
                value: "H–P: 7:00–18:00",
                href: null,
                color: "#29ABE2",
              },
            ].map(({ icon: Icon, label, value, href, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${color}18` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <p
                    className="text-[#4A4A4A] text-xs font-medium uppercase tracking-widest"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-white text-sm font-medium hover:text-[#7DC243] transition-colors"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p
                      className="text-white text-sm font-medium"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
