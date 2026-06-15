"use client";

import Link from "next/link";
import Image from "next/image";
import { LucideIcon, Phone, CheckCircle, ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";

interface Spec {
  label: string;
  value: string;
  highlight?: boolean;
}

interface MiniCard {
  title: string;
  items?: string[];
  text?: string;
}

interface ServiceDetailProps {
  icon: LucideIcon;
  eyebrow?: string;
  title: string;
  color: string;
  image?: string;
  paragraphs: string[];
  specs?: Spec[];
  specsLabel?: string;
  stepsTitle?: string;
  steps?: string[];
  miniCards?: MiniCard[];
  checks?: string[];
  callout?: string;
  ctaHref: string;
  ctaLabel: string;
  caption: string;
  flip?: boolean;
  bg?: "white" | "light";
}

export default function ServiceDetail({
  icon: Icon,
  eyebrow = "Szolgáltatás",
  title,
  color,
  image,
  paragraphs,
  specs,
  specsLabel = "Műszaki adatlap",
  stepsTitle,
  steps,
  miniCards,
  checks,
  callout,
  ctaHref,
  ctaLabel,
  caption,
  flip = false,
  bg = "white",
}: ServiceDetailProps) {
  return (
    <section className={bg === "light" ? "bg-[#F5F4F0] py-20 lg:py-28" : "bg-white py-20 lg:py-28"}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* lg:self-stretch lets the sticky media travel the full row height */}
          <FadeIn
            direction={flip ? "right" : "left"}
            className={`lg:self-stretch ${flip ? "lg:order-2" : ""}`}
          >
            <div className="lg:sticky lg:top-28">
              {image ? (
                <div className="group relative rounded-xl overflow-hidden aspect-[4/3.2] bg-[#141414] shadow-[0_18px_50px_-18px_rgba(20,24,28,0.38)]">
                  <Image
                    src={image}
                    alt={caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    style={{ filter: "saturate(0.92) contrast(1.05)" }}
                  />
                  {/* Corner accent + subtle bottom anchor */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/4 opacity-60"
                    style={{ background: "linear-gradient(180deg, transparent, rgba(15,15,15,0.45))" }}
                  />
                  <div className="absolute top-0 left-0 w-14 h-1" style={{ background: color }} />
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden aspect-[4/3.2] border border-[#2A2A2A] bg-[#141414]">
                  <div className="absolute inset-0 dot-grid opacity-30" />
                  <div
                    className="absolute inset-0"
                    style={{ background: `radial-gradient(ellipse at top right, ${color}22 0%, transparent 65%)` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon size={84} strokeWidth={1.2} style={{ color }} />
                  </div>
                </div>
              )}
              <p
                className="mt-3.5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A8A8A]"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                <span className="w-5 h-px bg-[#8A8A8A]" />
                {caption}
              </p>
            </div>
          </FadeIn>

          <FadeIn direction={flip ? "left" : "right"} className={flip ? "lg:order-1" : ""}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px]" style={{ background: color }} />
              <span
                className="text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ color, fontFamily: "Barlow, sans-serif" }}
              >
                {eyebrow}
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mb-5 leading-[1.05]"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              {title}
            </h2>
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-[#4A4A4A] text-[15px] leading-relaxed mb-4"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                {p}
              </p>
            ))}

            {specs && (
              <div className="rounded-lg border border-[#E0DFDB] overflow-hidden my-7">
                <div className="flex items-center justify-between px-5 py-3 border-b border-[#E0DFDB] bg-[#F5F4F0]">
                  <h4
                    className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A]"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    Paraméterek
                  </h4>
                  <span
                    className="text-[11px] text-[#8A8A8A] uppercase tracking-wider"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {specsLabel}
                  </span>
                </div>
                <table className="w-full">
                  <tbody>
                    {specs.map((s, i) => (
                      <tr
                        key={i}
                        className={`border-t border-[#E0DFDB] first:border-t-0 ${s.highlight ? "bg-[#F5F4F0]" : ""}`}
                      >
                        <td
                          className="py-2.5 px-5 text-sm text-[#8A8A8A]"
                          style={{ fontFamily: "Barlow, sans-serif" }}
                        >
                          {s.label}
                        </td>
                        <td
                          className={`py-2.5 px-5 text-sm text-right font-mono text-[#1A1A1A] ${
                            s.highlight ? "font-bold" : "font-semibold"
                          }`}
                        >
                          {s.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {steps && (
              <>
                {stepsTitle && (
                  <p
                    className="mt-7 mb-1 text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A]"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {stepsTitle}
                  </p>
                )}
                <ol className="grid">
                  {steps.map((step, i) => (
                    <li
                      key={i}
                      className="relative border-t border-[#E0DFDB] last:border-b py-4 pl-16 text-sm text-[#4A4A4A] leading-relaxed"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      <span className="absolute left-0 top-3.5 font-mono text-xs font-bold text-[#1A1A1A] bg-[#F5F4F0] border border-[#E0DFDB] rounded px-2 py-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </>
            )}

            {miniCards && (
              <div className="grid sm:grid-cols-2 gap-4 my-7">
                {miniCards.map((m, i) => (
                  <div key={i} className="rounded-lg border border-[#E0DFDB] p-5 bg-white">
                    <h4
                      className="text-base font-bold text-[#1A1A1A] mb-2.5 uppercase tracking-wide"
                      style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                    >
                      {m.title}
                    </h4>
                    {m.items ? (
                      <ul className="grid gap-1.5">
                        {m.items.map((it, j) => (
                          <li
                            key={j}
                            className="relative pl-3.5 text-sm text-[#8A8A8A]"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            <span className="absolute left-0 top-[0.65em] w-2 h-px bg-[#29ABE2]" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        className="text-sm text-[#8A8A8A] leading-relaxed"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        {m.text}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {checks && (
              <ul className="grid gap-3 my-7">
                {checks.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-[#4A4A4A]"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    <CheckCircle size={17} className="shrink-0 mt-0.5" style={{ color }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            )}

            {callout && (
              <p
                className="my-6 rounded-lg border border-[#E0DFDB] border-l-4 bg-[#F5F4F0] px-5 py-4 text-sm font-bold text-[#1A1A1A]"
                style={{ fontFamily: "Barlow, sans-serif", borderLeftColor: color }}
              >
                {callout}
              </p>
            )}

            <div className="flex flex-wrap gap-4 mt-8">
              <a href="tel:+36209959700" className="btn-brand">
                <Phone size={16} />
                Hívás most
              </a>
              <Link href={ctaHref} className="btn-brand-outline">
                {ctaLabel}
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
