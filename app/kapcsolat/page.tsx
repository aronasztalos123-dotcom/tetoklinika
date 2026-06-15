"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from "lucide-react";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "+36/20 995-9700",
    sub: "Hétfőtől péntekig 7:00–18:00",
    href: "tel:+36209959700",
    color: "#7DC243",
  },
  {
    icon: Mail,
    label: "Email",
    value: "tetoklinika@gmail.com",
    sub: "Általában 24 órán belül válaszolunk",
    href: "mailto:tetoklinika@gmail.com",
    color: "#29ABE2",
  },
  {
    icon: MapPin,
    label: "Iroda",
    value: "9022 Győr",
    sub: "Bajcsy-Zsilinszky u. 59. fszt.",
    href: "https://maps.google.com/?q=9022+Győr,+Bajcsy-Zsilinszky+u.+59",
    color: "#7DC243",
  },
  {
    icon: Clock,
    label: "Nyitvatartás",
    value: "H–P: 7:00–18:00",
    sub: "Szombat: 8:00–13:00",
    href: null,
    color: "#29ABE2",
  },
];

export default function KapcsolatPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Főoldal", href: "/" },
          { label: "Kapcsolat" },
        ]}
        title="Vegye fel velünk a kapcsolatot"
        subtitle="Ingyenes felmérés"
        description="Hívjon minket vagy töltse ki az űrlapot. Ingyenes helyszíni felmérést és árajánlatot készítünk."
        accentColor="green"
      />

      {/* Contact cards */}
      <section className="bg-[#F5F4F0] py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              const content = (
                <div className="bg-white rounded-xl p-6 border border-[#E0DFDB] shadow-card hover:border-[#7DC243] hover:shadow-card-hover transition-all duration-300 h-full">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${info.color}15` }}
                  >
                    <Icon size={22} style={{ color: info.color }} />
                  </div>
                  <p
                    className="text-xs font-bold text-[#8A8A8A] uppercase tracking-widest mb-1"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {info.label}
                  </p>
                  <p
                    className="text-lg font-black text-[#1A1A1A] uppercase mb-1"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {info.value}
                  </p>
                  <p
                    className="text-[#8A8A8A] text-sm"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {info.sub}
                  </p>
                </div>
              );
              return (
                <FadeIn key={info.label} delay={i * 0.07} direction="up">
                  {info.href ? (
                    <a href={info.href} className="block h-full" target={info.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </FadeIn>
              );
            })}
          </div>

          {/* Form + company info */}
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <FadeIn direction="left">
                <div className="bg-white rounded-2xl border border-[#E0DFDB] shadow-card p-8 lg:p-10">
                  <h2
                    className="text-4xl font-black text-[#1A1A1A] uppercase tracking-tight mb-2"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    Ajánlatkérő űrlap
                  </h2>
                  <p
                    className="text-[#8A8A8A] text-sm mb-8"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    Töltse ki az alábbi mezőket, és hamarosan felvesszük Önnel a kapcsolatot.
                  </p>

                  {sent ? (
                    <div className="flex flex-col items-center py-12 text-center">
                      <div className="w-16 h-16 rounded-full bg-[#EDF7E0] flex items-center justify-center mb-4">
                        <CheckCircle size={32} className="text-[#7DC243]" />
                      </div>
                      <h3
                        className="text-3xl font-black text-[#1A1A1A] uppercase mb-2"
                        style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                      >
                        Köszönjük!
                      </h3>
                      <p
                        className="text-[#4A4A4A] text-base"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        Üzenetét megkaptuk. Hamarosan felvesszük Önnel a kapcsolatot.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            className="block text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-2"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            Neve *
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Kovács János"
                            className="w-full px-4 py-3 rounded-lg border border-[#E0DFDB] bg-[#F5F4F0] text-[#1A1A1A] placeholder-[#8A8A8A] focus:outline-none focus:border-[#7DC243] focus:ring-2 focus:ring-[#7DC243]/20 transition-all text-sm"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          />
                        </div>
                        <div>
                          <label
                            className="block text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-2"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            Telefonszám *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+36 30 123 4567"
                            className="w-full px-4 py-3 rounded-lg border border-[#E0DFDB] bg-[#F5F4F0] text-[#1A1A1A] placeholder-[#8A8A8A] focus:outline-none focus:border-[#7DC243] focus:ring-2 focus:ring-[#7DC243]/20 transition-all text-sm"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          className="block text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-2"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          Email cím
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="pelda@email.hu"
                          className="w-full px-4 py-3 rounded-lg border border-[#E0DFDB] bg-[#F5F4F0] text-[#1A1A1A] placeholder-[#8A8A8A] focus:outline-none focus:border-[#7DC243] focus:ring-2 focus:ring-[#7DC243]/20 transition-all text-sm"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-2"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          Igényelt szolgáltatás
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-[#E0DFDB] bg-[#F5F4F0] text-[#1A1A1A] focus:outline-none focus:border-[#7DC243] focus:ring-2 focus:ring-[#7DC243]/20 transition-all text-sm"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          <option value="">Kérem válasszon...</option>
                          <option>Tetőfedés</option>
                          <option>Tetőjavítás</option>
                          <option>Bádogos munkák</option>
                          <option>Palatető felújítás</option>
                          <option>Tető szigetelés</option>
                          <option>Magasnyomású tisztítás</option>
                          <option>Egyéb / Nem tudom</option>
                        </select>
                      </div>
                      <div>
                        <label
                          className="block text-xs font-bold text-[#4A4A4A] uppercase tracking-widest mb-2"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          Üzenet / Rövid leírás
                        </label>
                        <textarea
                          name="message"
                          rows={4}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Írja le röviden a munkát, a tető méretét, a helyszínt..."
                          className="w-full px-4 py-3 rounded-lg border border-[#E0DFDB] bg-[#F5F4F0] text-[#1A1A1A] placeholder-[#8A8A8A] focus:outline-none focus:border-[#7DC243] focus:ring-2 focus:ring-[#7DC243]/20 transition-all text-sm resize-none"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        />
                      </div>
                      <button type="submit" className="btn-brand w-full justify-center">
                        <Send size={16} />
                        Üzenet küldése
                      </button>
                      <p
                        className="text-[#8A8A8A] text-xs text-center"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        Az adatokat bizalmasan kezeljük és csak az ajánlatkérés teljesítéséhez használjuk.
                      </p>
                    </form>
                  )}
                </div>
              </FadeIn>
            </div>

            {/* Company info + FAQ */}
            <div className="lg:col-span-2">
              <FadeIn direction="right" delay={0.1}>
                <div className="bg-[#0F0F0F] rounded-2xl p-8 border border-[#2A2A2A] mb-6">
                  <h3
                    className="text-2xl font-black text-white uppercase mb-5"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    Cégadatok
                  </h3>
                  <dl className="space-y-4">
                    {[
                      { dt: "Cégnév", dd: "GRUDA-BAU Kft." },
                      { dt: "Márkanév", dd: "Tetőklinika" },
                      { dt: "Adószám", dd: "22780267-2-08" },
                      { dt: "Cégjegyzékszám", dd: "08-09-020290" },
                      { dt: "Alapítva", dd: "1998" },
                      { dt: "Kapcsolattartó", dd: "Martinkó Miklós" },
                    ].map(({ dt, dd }) => (
                      <div key={dt} className="flex justify-between gap-4">
                        <dt
                          className="text-[#4A4A4A] text-xs uppercase tracking-widest shrink-0"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          {dt}
                        </dt>
                        <dd
                          className="text-white text-sm font-medium text-right"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          {dd}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="bg-white rounded-2xl p-8 border border-[#E0DFDB] shadow-card">
                  <h3
                    className="text-2xl font-black text-[#1A1A1A] uppercase mb-5"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    Gyors válaszok
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        q: "Ingyenes-e a felmérés?",
                        a: "Igen, a helyszíni felmérés és az árajánlat teljesen díjmentes.",
                      },
                      {
                        q: "Mennyi idő alatt tudnak kijönni?",
                        a: "Sürgős esetekben 24-48 órán belül, egyébként 1-2 héten belül.",
                      },
                      {
                        q: "Van garanciájuk a munkára?",
                        a: "Igen, minden kivitelezési munkánkra 5 év garanciát vállalunk.",
                      },
                    ].map(({ q, a }) => (
                      <div
                        key={q}
                        className="border-b border-[#E0DFDB] pb-4 last:border-0 last:pb-0"
                      >
                        <p
                          className="text-[#1A1A1A] text-sm font-bold mb-1"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          {q}
                        </p>
                        <p
                          className="text-[#4A4A4A] text-sm"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          {a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Map embed placeholder */}
      <section className="h-80 bg-[#E0DFDB] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={40} className="text-[#7DC243] mx-auto mb-3" />
            <p
              className="text-[#4A4A4A] font-bold text-xl uppercase"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              9022 Győr, Bajcsy-Zsilinszky u. 59.
            </p>
            <a
              href="https://maps.google.com/?q=9022+Győr,+Bajcsy-Zsilinszky+u+59"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-[#7DC243] font-bold text-sm hover:underline"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Megtekintés Google Térképen →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
