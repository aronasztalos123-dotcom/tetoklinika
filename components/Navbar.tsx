"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const services = [
  { href: "/tetofedes", label: "Tetőfedés" },
  { href: "/tetojavitas", label: "Tetőjavítás" },
  { href: "/badogos-munkak", label: "Bádogos munkák" },
  { href: "/palateto-felujitas", label: "Palatető felújítás" },
  { href: "/teto-szigeteles", label: "Tető szigetelés" },
];

const navLinks = [
  { href: "/", label: "Főoldal" },
  { href: "/szolgaltatasok", label: "Szolgáltatások", hasDropdown: true },
  { href: "/#referenciak", label: "Referenciák" },
  { href: "/arkalkulator", label: "Árkalkulátor" },
  { href: "/kapcsolat", label: "Kapcsolat" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [servicesOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isServiceActive = services.some((s) => pathname === s.href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
          scrolled
            ? "bg-white/96 backdrop-blur-sm shadow-[0_1px_20px_rgba(0,0,0,0.08)] border-b border-[#E0DFDB]"
            : "bg-transparent"
        }`}
      >
        {/* ── DESKTOP ── */}
        <div className="hidden lg:flex h-full items-center justify-between container-custom">

          <Link href="/" aria-label="Tetőklinika főoldal" className="shrink-0">
            <Image
              src="/tetoklinikalogo-transparent.png"
              alt="Tetőklinika"
              width={200}
              height={94}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-8" aria-label="Fő navigáció">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.hasDropdown && isServiceActive);

              if (link.hasDropdown) {
                return (
                  <div key={link.href} className="relative" ref={servicesRef}>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      className={`flex items-center gap-1.5 text-[15px] font-semibold transition-colors pb-px border-b-2 ${
                        isActive
                          ? "text-[#7DC243] border-[#7DC243]"
                          : scrolled
                          ? "text-[#4A4A4A] border-transparent hover:text-[#1A1A1A]"
                          : "text-white/90 border-transparent hover:text-[#7DC243]"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown */}
                    <div
                      className={`absolute top-full left-0 mt-3 w-56 bg-white rounded-lg border border-[#E0DFDB] shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden transition-all duration-200 origin-top ${
                        servicesOpen
                          ? "opacity-100 scale-y-100 pointer-events-auto"
                          : "opacity-0 scale-y-95 pointer-events-none"
                      }`}
                    >
                      <div className="h-[3px] bg-gradient-to-r from-[#7DC243] to-[#29ABE2]" />
                      <div className="py-2">
                        {services.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className={`block px-4 py-2.5 text-[14px] transition-colors ${
                              pathname === s.href
                                ? "text-[#7DC243] bg-[#EDF7E0] font-semibold"
                                : "text-[#4A4A4A] hover:bg-[#F5F4F0] hover:text-[#1A1A1A]"
                            }`}
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            {s.label}
                          </Link>
                        ))}
                        <div className="mx-4 my-1.5 border-t border-[#E0DFDB]" />
                        <Link
                          href="/szolgaltatasok"
                          className="block px-4 py-2.5 text-[13px] font-bold text-[#7DC243] hover:bg-[#EDF7E0] transition-colors"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          Összes szolgáltatás →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-semibold transition-colors pb-px border-b-2 ${
                    isActive
                      ? "text-[#7DC243] border-[#7DC243]"
                      : scrolled
                      ? "text-[#4A4A4A] border-transparent hover:text-[#1A1A1A]"
                      : "text-white/90 border-transparent hover:text-[#7DC243]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Phone CTA */}
          <a
            href="tel:+36209959700"
            className="flex items-center gap-2 bg-[#7DC243] hover:bg-[#5E9430] text-white font-bold px-5 py-2.5 rounded text-[14px] transition-all hover:-translate-y-px hover:shadow-[0_4px_16px_rgba(125,194,67,0.35)] shrink-0"
            style={{ fontFamily: "Barlow, sans-serif" }}
          >
            <Phone size={15} />
            +36/20 995-9700
          </a>
        </div>

        {/* ── MOBILE BAR ── */}
        <div
          className={`flex lg:hidden w-full h-full items-center justify-between px-4 transition-all duration-300 ${
            scrolled ? "bg-white border-b border-[#E0DFDB]" : "bg-transparent"
          }`}
        >
          <Link href="/" aria-label="Tetőklinika főoldal">
            <Image
              src="/tetoklinikalogo-transparent.png"
              alt="Tetőklinika"
              width={170}
              height={80}
              className="h-10 w-auto"
              priority
            />
          </Link>
          <button
            className={`p-2 transition-colors ${
              scrolled ? "text-[#1A1A1A]" : "text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Menü bezárása" : "Menü megnyitása"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* ── MOBILE OVERLAY ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0F0F0F] flex flex-col pt-[72px]"
          role="dialog"
          aria-modal="true"
        >
          {/* Logo in overlay header */}
          <div className="px-6 py-4 border-b border-[#222]">
            <Image
              src="/tetoklinikalogo-transparent.png"
              alt="Tetőklinika"
              width={170}
              height={80}
              className="h-10 w-auto"
            />
          </div>

          <nav className="flex flex-col px-6 gap-0" aria-label="Mobil navigáció">
            <Link
              href="/"
              className={`text-2xl font-black uppercase py-4 border-b border-[#222] tracking-wide ${
                pathname === "/" ? "text-[#7DC243]" : "text-white"
              }`}
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Főoldal
            </Link>

            <div className="py-3 border-b border-[#222]">
              <Link
                href="/szolgaltatasok"
                className={`text-2xl font-black uppercase tracking-wide ${
                  isServiceActive ? "text-[#7DC243]" : "text-white"
                }`}
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                Szolgáltatások
              </Link>
              <div className="mt-3 ml-4 flex flex-col gap-1">
                {services.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className={`py-1.5 text-base transition-colors ${
                      pathname === s.href ? "text-[#7DC243]" : "text-white/50 hover:text-white"
                    }`}
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/#referenciak"
              className="text-2xl font-black uppercase py-4 border-b border-[#222] tracking-wide text-white"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              onClick={() => setMobileOpen(false)}
            >
              Referenciák
            </Link>

            <Link
              href="/arkalkulator"
              className={`text-2xl font-black uppercase py-4 border-b border-[#222] tracking-wide ${
                pathname === "/arkalkulator" ? "text-[#7DC243]" : "text-white"
              }`}
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Árkalkulátor
            </Link>

            <Link
              href="/kapcsolat"
              className={`text-2xl font-black uppercase py-4 tracking-wide ${
                pathname === "/kapcsolat" ? "text-[#7DC243]" : "text-white"
              }`}
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Kapcsolat
            </Link>
          </nav>

          <div className="p-6 mt-auto">
            <a href="tel:+36209959700" className="btn-brand w-full justify-center text-center">
              <Phone size={18} />
              Hívjon most: +36/20 995-9700
            </a>
          </div>
        </div>
      )}
    </>
  );
}
