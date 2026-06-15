"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import FadeIn from "@/components/FadeIn";

interface PriceRow {
  label: string;
  value: string;
}

interface FaqItem {
  q: string;
  a?: string;
  prices?: PriceRow[];
  note?: string;
  linkHref?: string;
  linkLabel?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Hol lehet árajánlatot kérni?",
    a: "Árajánlatot telefonon, a honlapon keresztül, illetve email formájában lehet kérni.",
  },
  {
    q: "Hány napig tart a munka?",
    a: "A munkák kivitelezésének ideje változó, általában egy héten belül készen vagyunk vele.",
  },
  {
    q: "Mi mennyibe kerül?",
    prices: [
      { label: "Bitumenzsindely", value: "8–10 000 Ft-tól/m²" },
      { label: "Cserepeslemez", value: "13–14 000 Ft-tól/m²" },
      { label: "Tisztítás", value: "3 000 Ft-tól (felületfüggő)" },
    ],
    note: "A cserép ára nagyjából a lemezzel azonos, de a cserép típusa nagyban befolyásolja a végösszeget.",
  },
  {
    q: "Igénybe vehető állami támogatás?",
    a: "Igen, csapatunk tagjait képezik olyan kollégák is, akik pályázatírással foglalkoznak, és elvégzik az ezzel kapcsolatos papírmunkát.",
    linkHref: "/kapcsolat",
    linkLabel: "Elérhető támogatások, akár 6 millió Ft!",
  },
  {
    q: "Lehet valakivel személyesen beszélni?",
    a: "Természetesen, a helyszíni felmérés során.",
  },
  {
    q: "Milyen anyagokkal dolgoznak?",
    a: "A megrendelő igényei szerint bármit beszerzünk, illetve bármire adunk árajánlatot.",
  },
  {
    q: "Van-e garancia a munkára, ha igen, mennyi idő?",
    a: "Munkánkra 5 év garanciát vállalunk.",
  },
  {
    q: "Mennyi idő alatt érkezik meg az árajánlat?",
    a: "Az árajánlat 24–48 órán belül érkezik meg.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-28" id="gyik">
      <div className="container-custom">
        <FadeIn direction="up" className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-[#29ABE2]" />
            <span
              className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Gyakori kérdések
            </span>
            <div className="w-6 h-[2px] bg-[#29ABE2]" />
          </div>
          <h2
            className="text-5xl lg:text-6xl font-black text-[#1A1A1A] uppercase tracking-tight"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            Amit a legtöbben kérdeznek
          </h2>
        </FadeIn>

        <FadeIn direction="up" delay={0.1} className="max-w-[860px] mx-auto">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-t border-[#E0DFDB] last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-6 px-1 text-left cursor-pointer group"
                >
                  <span
                    className="text-lg lg:text-xl font-bold text-[#1A1A1A] uppercase tracking-wide"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-250 ${
                      isOpen
                        ? "bg-[#1A1A1A] border-[#1A1A1A] text-white"
                        : "border-[#E0DFDB] text-[#1A1A1A] group-hover:border-[#7DC243] group-hover:text-[#7DC243]"
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex"
                    >
                      <Plus size={15} />
                    </motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="pb-7 px-1 pr-14 text-[15px] text-[#4A4A4A] leading-relaxed"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        {item.a && <p>{item.a}</p>}
                        {item.prices && (
                          <ul className="grid gap-2 mt-1 max-w-md">
                            {item.prices.map((p) => (
                              <li
                                key={p.label}
                                className="flex justify-between gap-4 border-b border-dashed border-[#E0DFDB] pb-2 text-sm"
                              >
                                <span className="text-[#1A1A1A] font-medium">{p.label}</span>
                                <span className="font-mono text-[13px] text-[#1A1A1A]">{p.value}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.note && <p className="mt-3.5 text-sm text-[#8A8A8A]">{item.note}</p>}
                        {item.linkHref && (
                          <Link
                            href={item.linkHref}
                            className="inline-block mt-2 font-semibold text-[#7DC243] hover:text-[#5E9430] transition-colors"
                          >
                            {item.linkLabel}
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </FadeIn>
      </div>
    </section>
  );
}
