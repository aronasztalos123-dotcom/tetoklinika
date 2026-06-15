"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const GALLERIES = [
  { name: "Cserepeslemez fedés", prefix: 1, count: 12 },
  { name: "Cserépfedés", prefix: 2, count: 3 },
  { name: "Cseréptetők felújítása", prefix: 3, count: 4 },
  { name: "Palatetők felújítása", prefix: 4, count: 10 },
  { name: "Lapostető szigetelés", prefix: 5, count: 5 },
  { name: "Szórt habszigetelés", prefix: 6, count: 7 },
  { name: "Előtte–utána", prefix: 7, count: 3 },
];

export default function ReferenceGallery() {
  const [current, setCurrent] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const gallery = GALLERIES[current];
  const images = Array.from({ length: gallery.count }, (_, k) => ({
    thumb: `/refs/thumbs/${gallery.prefix}_${k + 1}.jpg`,
    full: `/refs/${gallery.prefix}_${k + 1}.jpg`,
    alt: `${gallery.name} – referencia ${k + 1}`,
  }));

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i - 1 + gallery.count) % gallery.count)),
    [gallery.count]
  );
  const next = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i + 1) % gallery.count)),
    [gallery.count]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIdx, close, prev, next]);

  return (
    <section className="bg-[#0F0F0F] py-20 lg:py-28 relative overflow-hidden" id="referenciak">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(125,194,67,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="container-custom relative z-10">
        <FadeIn direction="up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-[#29ABE2]" />
            <span
              className="text-[#29ABE2] text-xs font-semibold tracking-[0.15em] uppercase"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Referenciák
            </span>
          </div>
          <h2
            className="text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-4"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            Tekintse meg referencia munkáinkat!
          </h2>
          <p
            className="text-[#8A8A8A] text-lg max-w-xl mb-10"
            style={{ fontFamily: "Barlow, sans-serif" }}
          >
            Minden fotó saját kivitelezésű munkáinkról készült, kattintson a nagyításhoz.
          </p>
        </FadeIn>

        {/* Category tabs */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-9" role="tablist" aria-label="Referencia kategóriák">
            {GALLERIES.map((g, i) => (
              <button
                key={g.prefix}
                role="tab"
                aria-selected={i === current}
                onClick={() => setCurrent(i)}
                className={`relative rounded text-[13px] font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                  i === current
                    ? "text-[#0F0F0F]"
                    : "text-[#8A8A8A] border border-[#303030] hover:text-white hover:border-[#5A5A5A]"
                }`}
                style={{ fontFamily: "Barlow, sans-serif", padding: "10px 18px" }}
              >
                {i === current && (
                  <motion.span
                    layoutId="galTab"
                    className="absolute inset-0 rounded bg-[#7DC243]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{g.name}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Image grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {images.map((img, k) => (
              <motion.button
                key={img.full}
                onClick={() => setLightboxIdx(k)}
                className="group relative block w-full aspect-[4/3] rounded overflow-hidden bg-[#1A1A1A] cursor-zoom-in"
                aria-label={`${img.alt} megnyitása`}
                variants={{
                  hidden: { opacity: 0, y: 18, scale: 0.97 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <Image
                  src={img.thumb}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-all duration-500 ease-out group-hover:scale-105"
                  style={{ filter: "saturate(0.92)" }}
                />
                <div className="absolute inset-0 bg-[#0F0F0F]/0 group-hover:bg-[#0F0F0F]/25 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn
                    size={26}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                  />
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        <p
          className="mt-6 text-xs uppercase tracking-[0.14em] text-[#6A6A6A]"
          style={{ fontFamily: "Barlow, sans-serif" }}
        >
          {gallery.name} · {gallery.count} fotó
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#0C0F12]/95 flex items-center justify-center p-6 lg:p-12"
            role="dialog"
            aria-modal="true"
            aria-label="Kép nagyítva"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={images[lightboxIdx].full}
                src={images[lightboxIdx].full}
                alt={images[lightboxIdx].alt}
                className="max-w-[92vw] max-h-[82vh] rounded shadow-[0_30px_80px_rgba(0,0,0,0.6)] object-contain"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            <button
              onClick={close}
              aria-label="Bezárás"
              className="absolute top-5 right-6 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <button
              onClick={prev}
              aria-label="Előző kép"
              className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              aria-label="Következő kép"
              className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
            <p
              className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.12em] text-[#9AA6AF]"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              {gallery.name} · {lightboxIdx + 1} / {gallery.count}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
