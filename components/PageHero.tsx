"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Phone } from "lucide-react";
import { motion } from "framer-motion";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumb: BreadcrumbItem[];
  title: string;
  subtitle?: string;
  description?: string;
  accentColor?: "green" | "blue";
}

export default function PageHero({
  breadcrumb,
  title,
  subtitle,
  description,
  accentColor = "green",
}: PageHeroProps) {
  const accent = accentColor === "green" ? "#7DC243" : "#29ABE2";
  const pathname = usePathname();
  const onCalculatorPage = pathname === "/arkalkulator";

  return (
    <section className="relative bg-[#0F0F0F] overflow-hidden">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(125, 194, 67, 0.1) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Diagonal accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-5"
        style={{
          background: `linear-gradient(135deg, ${accent} 0%, transparent 60%)`,
        }}
      />

      {/* Bottom border line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: `linear-gradient(90deg, ${accent} 0%, #29ABE2 50%, transparent 100%)`,
        }}
      />

      <div className="container-custom relative z-10 py-20 lg:py-28">
        {/* Breadcrumb */}
        <motion.nav
          className="flex items-center gap-2 mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          aria-label="Útvonal"
        >
          {breadcrumb.map((item, idx) => (
            <span key={idx} className="flex items-center gap-2">
              {idx > 0 && <ChevronRight size={13} className="text-[#4A4A4A]" />}
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-[#8A8A8A] hover:text-white text-sm transition-colors"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="text-[#7DC243] text-sm font-medium"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </motion.nav>

        {/* Label */}
        {subtitle && (
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <div className="w-6 h-[2px]" style={{ background: accent }} />
            <span
              className="text-sm font-semibold tracking-widest uppercase"
              style={{ color: accent, fontFamily: "Barlow, sans-serif" }}
            >
              {subtitle}
            </span>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-none mb-6 max-w-3xl"
          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {title}
        </motion.h1>

        {/* Description */}
        {description && (
          <motion.p
            className="text-[#8A8A8A] text-lg max-w-xl leading-relaxed mb-8"
            style={{ fontFamily: "Barlow, sans-serif" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {description}
          </motion.p>
        )}

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a href="tel:+36209959700" className="btn-brand">
            <Phone size={16} />
            Hívjon most
          </a>
          {!onCalculatorPage && (
            <Link href="/arkalkulator" className="btn-white-outline">
              Számolja ki az árat
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}
