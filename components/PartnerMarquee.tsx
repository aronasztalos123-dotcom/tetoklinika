"use client";

/* eslint-disable @next/next/no-img-element */

const PARTNERS = [
  { src: "/partners/01_villas.png", name: "Villas" },
  { src: "/partners/02_general.png", name: "General Membrane" },
  { src: "/partners/03_index.png", name: "Index" },
  { src: "/partners/04_creaton.png", name: "Creaton" },
  { src: "/partners/05_blachotrapez.png", name: "Blachotrapez" },
  { src: "/partners/06_lindab.png", name: "Lindab" },
  { src: "/partners/07_bramac.jpg", name: "Bramac" },
  { src: "/partners/08_terran.jpg", name: "Terran" },
];

export default function PartnerMarquee() {
  return (
    <section className="bg-white border-b border-[#E0DFDB] py-11 overflow-hidden">
      <div className="container-custom">
        <p
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8A8A8A] mb-8"
          style={{ fontFamily: "Barlow, sans-serif" }}
        >
          Csak minőségi bádogos és tetőfedő anyagokat használunk
        </p>
      </div>
      <div
        className="relative marquee-mask"
        aria-label="Partnereink: Villas, General Membrane, Index, Creaton, Blachotrapez, Lindab, Bramac, Terran"
      >
        <div className="marquee-track flex items-center w-max">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-14 pr-14" aria-hidden={dup === 1}>
              {PARTNERS.map((p) => (
                <img
                  key={p.name}
                  src={p.src}
                  alt={dup === 0 ? p.name : ""}
                  loading="lazy"
                  className="h-9 w-auto shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
