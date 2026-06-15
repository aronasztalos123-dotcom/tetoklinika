import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ArrowRight, Calculator } from "lucide-react";

const serviceLinks = [
  { href: "/tetofedes", label: "Tetőfedés" },
  { href: "/tetojavitas", label: "Tetőjavítás" },
  { href: "/badogos-munkak", label: "Bádogos munkák" },
  { href: "/palateto-felujitas", label: "Palatető felújítás" },
  { href: "/teto-szigeteles", label: "Tető szigetelés" },
  { href: "/arkalkulator", label: "Árkalkulátor" },
  { href: "/#referenciak", label: "Referenciák" },
  { href: "/#gyik", label: "Gyakori kérdések" },
];

const areas = [
  "Győr-Moson-Sopron",
  "Vas megye",
  "Zala megye",
  "Veszprém megye",
  "Somogy megye",
  "Fejér megye",
  "Komárom-Esztergom",
  "Pest megye",
  "Szlovákia",
];

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-white" role="contentinfo">
      {/* Top CTA band */}
      <div className="border-b border-[#2A2A2A]">
        <div className="container-custom py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[#7DC243] text-sm font-semibold tracking-widest uppercase mb-1">
              Mennyibe kerül az Ön teteje?
            </p>
            <h3
              className="text-3xl font-black text-white"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Számolja ki pillanatok alatt!
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link href="/arkalkulator" className="btn-brand">
              <Calculator size={16} />
              Árkalkulátor
            </Link>
            <a href="tel:+36209959700" className="btn-white-outline">
              <Phone size={16} />
              +36/20 995-9700
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/tetoklinikalogo-transparent.png"
              alt="Tetőklinika"
              width={150}
              height={48}
              className="h-10 w-auto mb-5 brightness-0 invert"
            />
            <p className="text-[#8A8A8A] text-sm leading-relaxed mb-6 max-w-xs" style={{ fontFamily: "Barlow, sans-serif" }}>
              Megbízható tetőfedési és tetőjavítási szakszolgálat 1998 óta.
              Osztrák és olasz anyagokkal, 5 év garanciával dolgozunk.
            </p>
            <div className="flex items-center gap-2 text-[#8A8A8A] text-xs">
              <span className="w-2 h-2 rounded-full bg-[#7DC243]" />
              GRUDA-BAU Kft. · Adószám: 22780267-2-08
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-xs font-bold text-white tracking-widest uppercase mb-6"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Szolgáltatások
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-[#8A8A8A] hover:text-white text-sm transition-colors group"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    <ArrowRight size={12} className="text-[#7DC243] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div>
            <h3
              className="text-xs font-bold text-white tracking-widest uppercase mb-6"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Munkaterület
            </h3>
            <ul className="space-y-2">
              {areas.map((area) => (
                <li
                  key={area}
                  className="text-[#8A8A8A] text-sm"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-xs font-bold text-white tracking-widest uppercase mb-6"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Elérhetőség
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+36209959700"
                  className="flex items-start gap-3 text-[#8A8A8A] hover:text-white text-sm transition-colors"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  <Phone size={15} className="mt-0.5 shrink-0 text-[#7DC243]" />
                  +36/20 995-9700
                </a>
              </li>
              <li>
                <a
                  href="mailto:tetoklinika@gmail.com"
                  className="flex items-start gap-3 text-[#8A8A8A] hover:text-white text-sm transition-colors"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-[#7DC243]" />
                  tetoklinika@gmail.com
                </a>
              </li>
              <li>
                <div
                  className="flex items-start gap-3 text-[#8A8A8A] text-sm"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  <MapPin size={15} className="mt-0.5 shrink-0 text-[#29ABE2]" />
                  <span>
                    9022 Győr,<br />
                    Bajcsy-Zsilinszky u. 59. fszt.
                  </span>
                </div>
              </li>
              <li>
                <div
                  className="flex items-start gap-3 text-[#8A8A8A] text-sm"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  <Clock size={15} className="mt-0.5 shrink-0 text-[#29ABE2]" />
                  <div>
                    <p>H–P: 7:00–18:00</p>
                    <p>Szo: 8:00–13:00</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#4A4A4A] text-xs" style={{ fontFamily: "Barlow, sans-serif" }}>
            © {new Date().getFullYear()} Tetőklinika · GRUDA-BAU Kft. Minden jog fenntartva.
          </p>
          <p className="text-[#4A4A4A] text-xs" style={{ fontFamily: "Barlow, sans-serif" }}>
            Kapcsolattartó: Martinkó Miklós
          </p>
        </div>
      </div>
    </footer>
  );
}
