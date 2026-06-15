"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Home,
  Shield,
  Mountain,
  Droplets,
  Wrench,
  Minus,
  Plus,
  ArrowRight,
  ArrowLeft,
  Check,
  User,
  Mail,
  Phone,
  MapPin,
  Pencil,
  PartyPopper,
  Send,
  type LucideIcon,
} from "lucide-react";

const cubicBezier: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TOTAL_STEPS = 6;

/* ── Roof shape data + schematic icon ── */

type RoofShapeId =
  | "nyeregteto"
  | "felnyeregteto"
  | "kontyteto"
  | "satorteto"
  | "lalaku"
  | "laposteto";

interface RoofShapeOption {
  id: RoofShapeId;
  label: string;
  sub: string;
}

const roofShapes: RoofShapeOption[] = [
  { id: "nyeregteto", label: "Nyeregtető", sub: "Klasszikus, két síkú" },
  { id: "felnyeregteto", label: "Félnyeregtető", sub: "Egy síkú, egyszerű forma" },
  { id: "kontyteto", label: "Kontytető", sub: "Levágott oromfalakkal" },
  { id: "satorteto", label: "Sátortető", sub: "Négy síkú, csúcsban záródó" },
  { id: "lalaku", label: "L alakú tető", sub: "Két szárny, völgy-vonallal" },
  { id: "laposteto", label: "Lapostető", sub: "Vízszintes kivitel" },
];

/* Isometric projection: axis A recedes to the right, axis B recedes to the left,
   H is straight up – classic 2:1 dimetric "corner view" used for flat-illustration icons. */
const ISO_X = 17;
const ISO_Y = 8.5;
const LX = 4.4;
const LZ = 2.6;
const WALL_H = 19;
const ORIGIN_X = 72;
const ORIGIN_Y = 120;

type Pt = [number, number];

function iso(a: number, b: number, h: number): Pt {
  return [ORIGIN_X + (a - b) * ISO_X, ORIGIN_Y - (a + b) * ISO_Y - h];
}

function poly(...points: Pt[]): string {
  return points.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
}

const ROOF_FRONT = "#7DC243";
const ROOF_SIDE = "#5B9433";
const ROOF_SHADOW = "#467023";
const WALL_FRONT = "#FFFFFF";
const WALL_SIDE = "#E4E0D6";
const WALL_STROKE = "#D2CCC0";
const WINDOW_FILL = "#29ABE2";
const WINDOW_FRAME = "#1A1A1A";
const DIM_COLOR = "#29ABE2";

function DimLine({
  from,
  to,
  label,
  side = 1,
  gap = 8,
}: {
  from: Pt;
  to: Pt;
  label: string;
  side?: 1 | -1;
  gap?: number;
}) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * side;
  const ny = (dx / len) * side;
  const p1: Pt = [from[0] + nx * gap, from[1] + ny * gap];
  const p2: Pt = [to[0] + nx * gap, to[1] + ny * gap];
  const mid: Pt = [(p1[0] + p2[0]) / 2 + nx * 6.5, (p1[1] + p2[1]) / 2 + ny * 6.5];
  const tick = 2.4;
  return (
    <g>
      <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={DIM_COLOR} strokeWidth="0.9" strokeLinecap="round" />
      <line
        x1={p1[0] - nx * tick}
        y1={p1[1] - ny * tick}
        x2={p1[0] + nx * tick}
        y2={p1[1] + ny * tick}
        stroke={DIM_COLOR}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <line
        x1={p2[0] - nx * tick}
        y1={p2[1] - ny * tick}
        x2={p2[0] + nx * tick}
        y2={p2[1] + ny * tick}
        stroke={DIM_COLOR}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx={mid[0]} cy={mid[1]} r="5.2" fill="#FFFFFF" stroke={DIM_COLOR} strokeWidth="0.9" />
      <text
        x={mid[0]}
        y={mid[1] + 0.5}
        fontSize="6.4"
        fontWeight="800"
        fill={DIM_COLOR}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ fontFamily: "Barlow Condensed, sans-serif" }}
      >
        {label}
      </text>
    </g>
  );
}

function RoofShapeIcon({ shape, active }: { shape: RoofShapeId; active: boolean }) {
  const Nt = iso(0, 0, WALL_H);
  const Rt = iso(LX, 0, WALL_H);
  const Kt = iso(0, LZ, WALL_H);
  const Ft = iso(LX, LZ, WALL_H);
  const N0 = iso(0, 0, 0);
  const R0 = iso(LX, 0, 0);
  const K0 = iso(0, LZ, 0);

  const windows = (
    <>
      {[0.85, 2.15, 3.45].map((wa) => {
        const b0 = iso(wa, 0, WALL_H * 0.34);
        const b1 = iso(wa + 0.62, 0, WALL_H * 0.34);
        const t1 = iso(wa + 0.62, 0, WALL_H * 0.78);
        const t0 = iso(wa, 0, WALL_H * 0.78);
        return (
          <polygon
            key={wa}
            points={poly(b0, b1, t1, t0)}
            fill={WINDOW_FILL}
            stroke={WINDOW_FRAME}
            strokeOpacity="0.18"
            strokeWidth="0.6"
          />
        );
      })}
      {(() => {
        const wb = 1.05;
        const b0 = iso(0, wb, WALL_H * 0.34);
        const b1 = iso(0, wb + 0.66, WALL_H * 0.34);
        const t1 = iso(0, wb + 0.66, WALL_H * 0.78);
        const t0 = iso(0, wb, WALL_H * 0.78);
        return (
          <polygon
            points={poly(b0, b1, t1, t0)}
            fill={WINDOW_FILL}
            fillOpacity="0.75"
            stroke={WINDOW_FRAME}
            strokeOpacity="0.18"
            strokeWidth="0.6"
          />
        );
      })()}
    </>
  );

  const groundShadow = (() => {
    const pad = 0.45;
    const g0 = iso(-pad, -pad, 0);
    const g1 = iso(LX + pad, -pad, 0);
    const g2 = iso(LX + pad, LZ + pad, 0);
    const g3 = iso(-pad, LZ + pad, 0);
    return <polygon points={poly(g0, g1, g2, g3)} fill="#1A1A1A" fillOpacity="0.07" />;
  })();

  const FASCIA_DEPTH = 2.6;
  const NtF = iso(0, 0, WALL_H - FASCIA_DEPTH);
  const RtF = iso(LX, 0, WALL_H - FASCIA_DEPTH);
  const KtF = iso(0, LZ, WALL_H - FASCIA_DEPTH);

  const walls = (
    <>
      <polygon points={poly(N0, R0, Rt, Nt)} fill={WALL_FRONT} stroke={WALL_STROKE} strokeWidth="0.7" />
      <polygon points={poly(N0, K0, Kt, Nt)} fill={WALL_SIDE} stroke={WALL_STROKE} strokeWidth="0.7" />
      {windows}
      {/* fascia – the visible underside edge of the roof, wrapping the front and side eaves */}
      <polygon points={poly(NtF, RtF, Rt, Nt)} fill={ROOF_SIDE} />
      <polygon points={poly(NtF, KtF, Kt, Nt)} fill={ROOF_SHADOW} />
    </>
  );

  let roof: ReactNode = null;
  let dims: ReactNode = null;

  switch (shape) {
    case "nyeregteto": {
      const rise = 15;
      const ridgeN = iso(0, LZ / 2, WALL_H + rise);
      const ridgeF = iso(LX, LZ / 2, WALL_H + rise);
      roof = (
        <>
          <polygon points={poly(Nt, Kt, ridgeN)} fill={WALL_FRONT} stroke={WALL_STROKE} strokeWidth="0.7" />
          <polygon points={poly(Nt, Rt, ridgeF, ridgeN)} fill={ROOF_FRONT} />
          <line x1={ridgeN[0]} y1={ridgeN[1]} x2={ridgeF[0]} y2={ridgeF[1]} stroke={ROOF_SIDE} strokeWidth="0.7" />
        </>
      );
      dims = (
        <>
          <DimLine from={Nt} to={Rt} label="A" side={-1} gap={9} />
          <DimLine from={Rt} to={ridgeF} label="B" side={1} gap={7} />
        </>
      );
      break;
    }
    case "felnyeregteto": {
      const rise = 16;
      const Kh = iso(0, LZ, WALL_H + rise);
      const Fh = iso(LX, LZ, WALL_H + rise);
      roof = (
        <>
          <polygon points={poly(Nt, Kt, Kh)} fill={WALL_FRONT} stroke={WALL_STROKE} strokeWidth="0.7" />
          <polygon points={poly(Nt, Rt, Fh, Kh)} fill={ROOF_FRONT} />
        </>
      );
      dims = (
        <>
          <DimLine from={Nt} to={Rt} label="A" side={-1} gap={9} />
          <DimLine from={Kt} to={Kh} label="B" side={-1} gap={8} />
        </>
      );
      break;
    }
    case "kontyteto": {
      const rise = 14;
      const inset = LZ / 2;
      const ridgeN = iso(inset, LZ / 2, WALL_H + rise);
      const ridgeF = iso(LX - inset, LZ / 2, WALL_H + rise);
      roof = (
        <>
          <polygon points={poly(Nt, Kt, ridgeN)} fill={ROOF_SHADOW} />
          <polygon points={poly(Nt, Rt, ridgeF, ridgeN)} fill={ROOF_FRONT} />
          <line x1={Nt[0]} y1={Nt[1]} x2={ridgeN[0]} y2={ridgeN[1]} stroke={ROOF_SHADOW} strokeWidth="0.8" />
          <line x1={ridgeN[0]} y1={ridgeN[1]} x2={ridgeF[0]} y2={ridgeF[1]} stroke={ROOF_SIDE} strokeWidth="0.7" />
        </>
      );
      dims = (
        <>
          <DimLine from={Nt} to={Rt} label="A" side={-1} gap={9} />
          <DimLine from={Rt} to={ridgeF} label="B" side={1} gap={7} />
        </>
      );
      break;
    }
    case "satorteto": {
      const rise = 18;
      const apex = iso(LX / 2, LZ / 2, WALL_H + rise);
      roof = (
        <>
          <polygon points={poly(Nt, Kt, apex)} fill={ROOF_SHADOW} />
          <polygon points={poly(Nt, Rt, apex)} fill={ROOF_FRONT} />
          <line x1={Nt[0]} y1={Nt[1]} x2={apex[0]} y2={apex[1]} stroke={ROOF_SHADOW} strokeWidth="0.8" />
          <line x1={Rt[0]} y1={Rt[1]} x2={apex[0]} y2={apex[1]} stroke={ROOF_SIDE} strokeWidth="0.6" />
          <line x1={Kt[0]} y1={Kt[1]} x2={apex[0]} y2={apex[1]} stroke={ROOF_SHADOW} strokeWidth="0.6" />
        </>
      );
      dims = (
        <>
          <DimLine from={Nt} to={Rt} label="A" side={-1} gap={9} />
          <DimLine from={Nt} to={Kt} label="A" side={1} gap={9} />
        </>
      );
      break;
    }
    case "lalaku": {
      const rise = 13;
      const wingLen = 1.8;
      const wingDepth = 1.3;
      const wingRise = 11;
      const a0 = LX - wingLen;

      const ridgeN = iso(0, LZ / 2, WALL_H + rise);
      const ridgeF = iso(LX, LZ / 2, WALL_H + rise);

      const wN0 = iso(a0, -wingDepth, 0);
      const wR0 = iso(LX, -wingDepth, 0);
      const wNt = iso(a0, -wingDepth, WALL_H);
      const wRt = iso(LX, -wingDepth, WALL_H);
      const sNear0 = iso(a0, 0, 0);
      const sNeart = iso(a0, 0, WALL_H);

      const ridgeWN = iso(a0, -wingDepth / 2, WALL_H + wingRise);
      const ridgeWF = iso(LX, -wingDepth / 2, WALL_H + wingRise);

      roof = (
        <>
          <polygon points={poly(Nt, Kt, ridgeN)} fill={WALL_FRONT} stroke={WALL_STROKE} strokeWidth="0.7" />
          <polygon points={poly(Nt, Rt, ridgeF, ridgeN)} fill={ROOF_FRONT} />
          <line x1={ridgeN[0]} y1={ridgeN[1]} x2={ridgeF[0]} y2={ridgeF[1]} stroke={ROOF_SIDE} strokeWidth="0.6" />

          <polygon points={poly(wN0, wR0, wRt, wNt)} fill={WALL_FRONT} stroke={WALL_STROKE} strokeWidth="0.7" />
          <polygon points={poly(wN0, sNear0, sNeart, wNt)} fill={WALL_SIDE} stroke={WALL_STROKE} strokeWidth="0.7" />
          <polygon points={poly(wNt, wRt, ridgeWF, ridgeWN)} fill={ROOF_FRONT} />
          <polygon points={poly(wNt, sNeart, ridgeWN)} fill={ROOF_SHADOW} />
          <line x1={ridgeWN[0]} y1={ridgeWN[1]} x2={ridgeWF[0]} y2={ridgeWF[1]} stroke={ROOF_SIDE} strokeWidth="0.6" />
        </>
      );
      dims = (
        <>
          <DimLine from={Nt} to={Rt} label="A" side={-1} gap={9} />
          <DimLine from={Nt} to={Kt} label="B" side={1} gap={9} />
          <DimLine from={wN0} to={wR0} label="D" side={-1} gap={7} />
          <DimLine from={wN0} to={sNear0} label="E" side={1} gap={6} />
        </>
      );
      break;
    }
    case "laposteto": {
      const parapet = 3.5;
      const NtP = iso(0, 0, WALL_H + parapet);
      const RtP = iso(LX, 0, WALL_H + parapet);
      const KtP = iso(0, LZ, WALL_H + parapet);
      roof = (
        <>
          <polygon points={poly(Nt, Rt, Ft, Kt)} fill={ROOF_FRONT} />
          <polygon points={poly(Nt, Rt, RtP, NtP)} fill={ROOF_SIDE} />
          <polygon points={poly(Nt, Kt, KtP, NtP)} fill={ROOF_SIDE} />
        </>
      );
      dims = (
        <>
          <DimLine from={Nt} to={Rt} label="A" side={-1} gap={9} />
          <DimLine from={Nt} to={Kt} label="B" side={1} gap={9} />
        </>
      );
      break;
    }
  }

  return (
    <svg
      viewBox="0 0 200 150"
      className="w-full h-full overflow-visible transition-all duration-300"
      style={{ opacity: active ? 1 : 0.92, filter: active ? "none" : "saturate(0.7)" }}
      aria-hidden="true"
    >
      {groundShadow}
      {walls}
      {roof}
      {dims}
    </svg>
  );
}

/* ── Material data ── */

interface MaterialOption {
  id: string;
  label: string;
  icon: LucideIcon;
}

const currentMaterials: MaterialOption[] = [
  { id: "nincs", label: "Nincs – új tető épül", icon: Wrench },
  { id: "cserep", label: "Cserép", icon: Home },
  { id: "cserepeslemez", label: "Cserepes lemez", icon: Layers },
  { id: "zsindely", label: "Bitumenes zsindely", icon: Shield },
  { id: "pvc", label: "PVC fólia", icon: Droplets },
  { id: "pala", label: "Pala", icon: Mountain },
];

const newMaterials: MaterialOption[] = [
  { id: "cserep", label: "Cserép", icon: Home },
  { id: "cserepeslemez", label: "Cserepes lemez", icon: Layers },
  { id: "zsindely", label: "Bitumenes zsindely", icon: Shield },
  { id: "pvc", label: "PVC fólia", icon: Droplets },
];

function findMaterial(list: MaterialOption[], id: string | null) {
  return list.find((m) => m.id === id) ?? null;
}

/* ── Layout helpers ── */

function SectionHeading({
  index,
  eyebrow,
  title,
  sub,
}: {
  index: number;
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-7 sm:mb-8">
      <p className="text-[11px] font-bold tracking-[0.28em] uppercase mb-2.5" style={{ color: "#7DC243" }}>
        {String(index).padStart(2, "0")} · {eyebrow}
      </p>
      <h2
        className="text-[26px] sm:text-[30px] font-bold text-[#1A1A1A] leading-[1.08] max-w-lg"
        style={{ fontFamily: "Barlow Condensed, sans-serif" }}
      >
        {title}
      </h2>
      {sub && <p className="text-sm text-[#A8A29E] mt-2.5 max-w-md leading-relaxed">{sub}</p>}
    </div>
  );
}

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-1.5 mb-10" aria-hidden="true">
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <div key={i} className="h-[3px] flex-1 rounded-full overflow-hidden bg-[#EFEDE8]">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, #7DC243, #29ABE2)" }}
            initial={false}
            animate={{ width: i < step ? "100%" : "0%" }}
            transition={{ duration: 0.35, ease: cubicBezier }}
          />
        </div>
      ))}
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  suffix: string;
  hint?: string;
}) {
  const adjust = (delta: number) => onChange(Math.min(max, Math.max(min, value + delta)));
  return (
    <div>
      <p className="text-sm font-semibold text-[#57534E] mb-2.5">{label}</p>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => adjust(-step)}
          className="w-10 h-10 rounded-full border border-[#E5E2DC] flex items-center justify-center text-[#57534E] hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-colors shrink-0"
          aria-label={`${label} csökkentése`}
        >
          <Minus size={15} />
        </button>
        <div className="flex items-baseline gap-1.5 min-w-[84px] justify-center">
          <span
            className="text-4xl font-black text-[#1A1A1A] tabular-nums leading-none"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            {value}
          </span>
          <span className="text-sm text-[#A8A29E] font-semibold">{suffix}</span>
        </div>
        <button
          type="button"
          onClick={() => adjust(step)}
          className="w-10 h-10 rounded-full border border-[#E5E2DC] flex items-center justify-center text-[#57534E] hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-colors shrink-0"
          aria-label={`${label} növelése`}
        >
          <Plus size={15} />
        </button>
      </div>
      {hint && <p className="text-xs text-[#A8A29E] mt-2.5 leading-relaxed max-w-xs">{hint}</p>}
    </div>
  );
}

function PitchGauge({ angle }: { angle: number }) {
  const clamped = Math.min(70, Math.max(10, angle));
  const cx = 15;
  const cy = 78;
  const radius = 58;
  const ticks = [10, 25, 40, 55, 70];
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 110 90" className="w-full max-w-[160px]" aria-hidden="true">
        <line x1={cx} y1={cy} x2={cx + radius + 4} y2={cy} stroke="#E5E2DC" strokeWidth="1.4" strokeDasharray="2.5 3" />
        {ticks.map((t) => (
          <g key={t} style={{ transformOrigin: `${cx}px ${cy}px`, transform: `rotate(-${t}deg)` }}>
            <line x1={cx + radius - 6} y1={cy} x2={cx + radius} y2={cy} stroke="#D8D4CD" strokeWidth="1.6" />
          </g>
        ))}
        <g style={{ transformOrigin: `${cx}px ${cy}px`, transform: `rotate(-${clamped}deg)` }}>
          <line x1={cx} y1={cy} x2={cx + radius - 8} y2={cy} stroke="#7DC243" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={cx + radius - 8} cy={cy} r="3.5" fill="#7DC243" />
        </g>
        <circle cx={cx} cy={cy} r="2.5" fill="#1A1A1A" />
      </svg>
      <p className="text-xs text-[#A8A29E] -mt-1">
        Hajlásszög: <span className="font-bold text-[#1A1A1A]">{clamped}°</span>
      </p>
    </div>
  );
}

function YesNoToggle({
  question,
  value,
  onChange,
}: {
  question: string;
  value: boolean | null;
  onChange: (v: boolean) => void;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-[#1A1A1A] mb-3 max-w-sm leading-snug">{question}</p>
      <div className="flex gap-3">
        {[
          { v: true, label: "Igen" },
          { v: false, label: "Nem" },
        ].map((opt) => {
          const selected = value === opt.v;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => onChange(opt.v)}
              className={`px-7 py-2.5 rounded-full text-sm font-bold transition-all ${
                selected ? "bg-[#1A1A1A] text-white" : "bg-[#F5F4F0] text-[#57534E] hover:bg-[#EEECEA]"
              }`}
              style={{ fontFamily: "Barlow, sans-serif" }}
              aria-pressed={selected}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MaterialList({
  options,
  selected,
  onSelect,
  disabled,
}: {
  options: MaterialOption[];
  selected: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className={`border-t border-[#EFEDE8] transition-opacity ${disabled ? "opacity-40 pointer-events-none" : ""}`}>
      {options.map((opt) => {
        const Icon = opt.icon;
        const isSelected = selected === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id)}
            disabled={disabled}
            className={`group w-full flex items-center gap-3.5 py-3.5 border-b border-[#EFEDE8] text-left transition-colors ${
              isSelected ? "" : "hover:bg-[#FCFBF9]"
            }`}
            aria-pressed={isSelected}
          >
            <span
              className="w-1 self-stretch rounded-full transition-colors duration-300"
              style={{ background: isSelected ? "#7DC243" : "transparent" }}
              aria-hidden="true"
            />
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300"
              style={{ background: isSelected ? "#7DC243" : "#F5F4F0" }}
            >
              <Icon size={16} className={isSelected ? "text-white" : "text-[#A8A29E]"} />
            </span>
            <span className="text-sm font-semibold text-[#1A1A1A] flex-1">{opt.label}</span>
            <span
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                isSelected ? "" : "border-[#D6D3D1]"
              }`}
              style={isSelected ? { background: "#7DC243", borderColor: "#7DC243" } : undefined}
              aria-hidden="true"
            >
              {isSelected && <Check size={11} className="text-white" strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TextField({
  label,
  icon: Icon,
  value,
  onChange,
  type = "text",
  hint,
}: {
  label: string;
  icon: LucideIcon;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  hint?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-[#57534E] mb-2 block">{label}</label>
      <div className="relative">
        <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A8A29E]" aria-hidden="true" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-[#E5E2DC] bg-white pl-11 pr-4 py-3 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#7DC243]"
          style={{ fontFamily: "Barlow, sans-serif" }}
        />
      </div>
      {hint && <p className="text-xs text-[#A8A29E] mt-1.5 leading-relaxed">{hint}</p>}
    </div>
  );
}

function SummaryRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-[#EFEDE8] last:border-b-0">
      <div className="min-w-0">
        <p className="text-xs text-[#A8A29E] mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-[#1A1A1A] break-words">{value}</p>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="flex items-center gap-1.5 text-xs font-semibold text-[#7DC243] hover:text-[#5E9430] transition-colors shrink-0 mt-0.5"
      >
        <Pencil size={12} />
        Módosítás
      </button>
    </div>
  );
}

function Rule() {
  return <div className="my-12 sm:my-14 border-t border-dashed border-[#E5E2DC]" aria-hidden="true" />;
}

/* ── Initial / reset state factory ── */

function makeInitialState() {
  return {
    roofShape: null as RoofShapeId | null,
    length: 10,
    pitch: 35,
    currentMaterial: null as string | null,
    newMaterial: null as string | null,
    wantsInsulation: null as boolean | null,
    wantsGutters: null as boolean | null,
    gutterLength: 0,
    downpipeLength: 0,
    name: "",
    email: "",
    phone: "",
    city: "",
  };
}

/* ── Component ── */

export default function KalkulatorClient() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [s, setS] = useState(makeInitialState);

  const selectedShape = roofShapes.find((r) => r.id === s.roofShape) ?? null;
  const selectedCurrentMaterial = findMaterial(currentMaterials, s.currentMaterial);
  const selectedNewMaterial = findMaterial(newMaterials, s.newMaterial);

  const canContinue = useMemo(() => {
    switch (step) {
      case 1:
        return s.roofShape !== null;
      case 2:
        return s.length > 0;
      case 3:
        return s.currentMaterial !== null && s.newMaterial !== null;
      case 4:
        if (s.wantsInsulation === null || s.wantsGutters === null) return false;
        if (s.wantsGutters && (s.gutterLength <= 0 || s.downpipeLength <= 0)) return false;
        return true;
      case 5:
        return s.name.trim() !== "" && s.email.trim() !== "" && s.phone.trim() !== "" && s.city.trim() !== "";
      default:
        return true;
    }
  }, [step, s]);

  const goNext = () => canContinue && setStep((v) => Math.min(TOTAL_STEPS, v + 1));
  const goBack = () => setStep((v) => Math.max(1, v - 1));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canContinue) return;
    setSubmitted(true);
  };

  const restart = () => {
    setS(makeInitialState());
    setStep(1);
    setSubmitted(false);
  };

  /* ── Thank-you screen ── */
  if (submitted) {
    return (
      <div className="max-w-[560px] mx-auto text-center py-10">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: cubicBezier }}
          className="w-16 h-16 rounded-2xl bg-[#1A1A1A] flex items-center justify-center mx-auto mb-6"
        >
          <PartyPopper size={26} className="text-[#7DC243]" />
        </motion.div>
        <h2
          className="text-3xl sm:text-4xl font-black text-[#1A1A1A] uppercase tracking-tight mb-4"
          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
        >
          Köszönjük, {s.name.split(" ")[0] || "kedves érdeklődő"}!
        </h2>
        <p className="text-[#787470] text-base leading-relaxed max-w-md mx-auto mb-8">
          Megkaptuk a kérését. Munkatársunk hamarosan felveszi Önnel a kapcsolatot a{" "}
          <span className="font-semibold text-[#1A1A1A]">{s.email || "megadott e-mail címen"}</span> vagy a{" "}
          <span className="font-semibold text-[#1A1A1A]">{s.phone || "megadott telefonszámon"}</span>, és pontos
          árajánlatot készít az Ön tetőjére.
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#57534E] hover:text-[#1A1A1A] transition-colors"
        >
          <ArrowLeft size={15} />
          Új kalkuláció indítása
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto">
      <ProgressBar step={step} />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.25, ease: cubicBezier }}
        >
          {/* ── Step 1: Roof shape ── */}
          {step === 1 && (
            <section>
              <SectionHeading
                index={1}
                eyebrow="Tető formája"
                title="Melyik forma hasonlít a tetejére?"
                sub="Csak válasszon egy közelítő formát – ez alapján tudjuk pontosan felmérni a munkát."
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {roofShapes.map((shape) => {
                  const selected = s.roofShape === shape.id;
                  return (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => setS((p) => ({ ...p, roofShape: shape.id }))}
                      className={`relative text-left rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 ${
                        selected
                          ? "bg-white border-[#7DC243] shadow-[0_16px_40px_-20px_rgba(125,194,67,0.55)] -translate-y-1"
                          : "bg-white border-[#ECE8E1] hover:border-[#D9D5CD] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-18px_rgba(26,26,26,0.2)]"
                      }`}
                      aria-pressed={selected}
                    >
                      {selected && (
                        <span
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-md"
                          style={{ background: "#7DC243" }}
                          aria-hidden="true"
                        >
                          <Check size={13} className="text-white" strokeWidth={3} />
                        </span>
                      )}
                      <div
                        className="aspect-[4/3] mb-3 rounded-xl p-2 transition-colors duration-300"
                        style={{ background: selected ? "#F4FAEE" : "#F8F6F2" }}
                      >
                        <RoofShapeIcon shape={shape.id} active={selected} />
                      </div>
                      <p
                        className="text-[13px] font-bold leading-tight text-[#1A1A1A]"
                        style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                      >
                        {shape.label.toUpperCase()}
                      </p>
                      <p className="text-[11px] mt-0.5 leading-snug text-[#A8A29E]">{shape.sub}</p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── Step 2: Roof dimensions ── */}
          {step === 2 && (
            <section>
              <SectionHeading
                index={2}
                eyebrow="Méretek"
                title="Adja meg a tető méreteit"
                sub="A hossz és a hajlásszög alapján tudjuk kiszámolni a tetőfelület nagyságát."
              />
              <div className="grid sm:grid-cols-2 gap-10 items-start">
                <div className="space-y-8">
                  <NumberField
                    label="A tető hossza"
                    value={s.length}
                    onChange={(v) => setS((p) => ({ ...p, length: v }))}
                    min={1}
                    max={60}
                    step={1}
                    suffix="méter"
                    hint="A legjellemzőbb oldal hossza – nem kell pontosnak lennie, a felmérésen finomítjuk."
                  />
                  <NumberField
                    label="Tető hajlásszöge"
                    value={s.pitch}
                    onChange={(v) => setS((p) => ({ ...p, pitch: v }))}
                    min={10}
                    max={70}
                    step={1}
                    suffix="fok"
                    hint="10 és 70 fok közötti érték – ha nem biztos benne, hagyja a javasolt értéken."
                  />
                </div>
                <div className="bg-white border border-[#ECE8E1] rounded-2xl p-6 flex flex-col items-center gap-6">
                  <div className="w-full max-w-[140px] aspect-[4/3] bg-[#F8F6F2] rounded-xl p-2">
                    {selectedShape && <RoofShapeIcon shape={selectedShape.id} active />}
                  </div>
                  <div className="w-full h-px bg-[#E5E2DC]" />
                  <PitchGauge angle={s.pitch} />
                </div>
              </div>
            </section>
          )}

          {/* ── Step 3: Material ── */}
          {step === 3 && (
            <section>
              <SectionHeading
                index={3}
                eyebrow="Fedőanyag"
                title="Milyen anyagról milyen anyagra váltana?"
                sub="Először a jelenlegi, majd az új fedőanyagot válassza ki."
              />
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A8A29E] mb-1">
                Jelenlegi tetőfedő anyag
              </p>
              <MaterialList
                options={currentMaterials}
                selected={s.currentMaterial}
                onSelect={(id) => setS((p) => ({ ...p, currentMaterial: id }))}
              />
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A8A29E] mt-8 mb-1">
                Új tetőfedő anyag
              </p>
              <MaterialList
                options={newMaterials}
                selected={s.newMaterial}
                onSelect={(id) => setS((p) => ({ ...p, newMaterial: id }))}
                disabled={s.currentMaterial === null}
              />
              {s.currentMaterial === null && (
                <p className="text-xs text-[#A8A29E] mt-3">
                  Először válassza ki a jelenlegi fedőanyagot, utána tudja kiválasztani az újat.
                </p>
              )}
            </section>
          )}

          {/* ── Step 4: Other requests ── */}
          {step === 4 && (
            <section>
              <SectionHeading
                index={4}
                eyebrow="Egyéb igények"
                title="Van más kérése is a munkával kapcsolatban?"
                sub="Ezek alapján tudjuk a kiszálláskor a teljes munkát felmérni."
              />
              <div className="space-y-8">
                <YesNoToggle
                  question="Kéri a tető hőszigetelését?"
                  value={s.wantsInsulation}
                  onChange={(v) => setS((p) => ({ ...p, wantsInsulation: v }))}
                />
                <YesNoToggle
                  question="Kéri ereszcsatorna és lefolyócsövek felszerelését?"
                  value={s.wantsGutters}
                  onChange={(v) => setS((p) => ({ ...p, wantsGutters: v }))}
                />

                <AnimatePresence initial={false}>
                  {s.wantsGutters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: cubicBezier }}
                      className="overflow-hidden"
                    >
                      <div className="grid sm:grid-cols-2 gap-8 pt-2">
                        <NumberField
                          label="Ereszcsatorna teljes hossza"
                          value={s.gutterLength}
                          onChange={(v) => setS((p) => ({ ...p, gutterLength: v }))}
                          min={0}
                          max={200}
                          step={5}
                          suffix="méter"
                        />
                        <NumberField
                          label="Lefolyók teljes hossza"
                          value={s.downpipeLength}
                          onChange={(v) => setS((p) => ({ ...p, downpipeLength: v }))}
                          min={0}
                          max={100}
                          step={1}
                          suffix="méter"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>
          )}

          {/* ── Step 5: Contact details ── */}
          {step === 5 && (
            <section>
              <SectionHeading
                index={5}
                eyebrow="Elérhetőségek"
                title="Hova küldjük az ajánlatot?"
                sub="Adja meg az elérhetőségeit – ezeket kizárólag az árajánlat elkészítéséhez használjuk."
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <TextField label="Név" icon={User} value={s.name} onChange={(v) => setS((p) => ({ ...p, name: v }))} />
                <TextField
                  label="E-mail cím"
                  icon={Mail}
                  type="email"
                  value={s.email}
                  onChange={(v) => setS((p) => ({ ...p, email: v }))}
                />
                <TextField
                  label="Telefonszám"
                  icon={Phone}
                  type="tel"
                  value={s.phone}
                  onChange={(v) => setS((p) => ({ ...p, phone: v }))}
                />
                <TextField
                  label="Helységnév"
                  icon={MapPin}
                  value={s.city}
                  onChange={(v) => setS((p) => ({ ...p, city: v }))}
                  hint="Ahol az ajánlat tárgyát képező épület található."
                />
              </div>
            </section>
          )}

          {/* ── Step 6: Summary & submit ── */}
          {step === 6 && selectedShape && (
            <section>
              <SectionHeading
                index={6}
                eyebrow="Összegzés"
                title="Ellenőrizze az adatait"
                sub="Mielőtt elküldi, nézze át még egyszer – bármelyik pontot módosíthatja."
              />

              <div className="grid sm:grid-cols-2 gap-x-10">
                <div>
                  <SummaryRow label="Tető formája" value={selectedShape.label} onEdit={() => setStep(1)} />
                  <SummaryRow
                    label="Méretek"
                    value={`${s.length} méter hosszú, ${s.pitch}° hajlásszögű tető`}
                    onEdit={() => setStep(2)}
                  />
                  <SummaryRow
                    label="Fedőanyag"
                    value={`${selectedCurrentMaterial?.label ?? "–"} → ${selectedNewMaterial?.label ?? "–"}`}
                    onEdit={() => setStep(3)}
                  />
                </div>
                <div>
                  <SummaryRow
                    label="Hőszigetelés"
                    value={s.wantsInsulation ? "Igen, kéri" : "Nem kéri"}
                    onEdit={() => setStep(4)}
                  />
                  <SummaryRow
                    label="Ereszcsatorna / lefolyó"
                    value={
                      s.wantsGutters
                        ? `Igen – ${s.gutterLength} m ereszcsatorna, ${s.downpipeLength} m lefolyó`
                        : "Nem kéri"
                    }
                    onEdit={() => setStep(4)}
                  />
                  <SummaryRow
                    label="Elérhetőségek"
                    value={`${s.name} · ${s.email} · ${s.phone} · ${s.city}`}
                    onEdit={() => setStep(5)}
                  />
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      <Rule />

      {/* ── Navigation ── */}
      <div className="flex items-center justify-between gap-4">
        {step > 1 ? (
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#787470] hover:text-[#1A1A1A] transition-colors"
          >
            <ArrowLeft size={15} />
            Vissza
          </button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            onClick={goNext}
            disabled={!canContinue}
            className="inline-flex items-center gap-2 bg-[#7DC243] hover:bg-[#5E9430] disabled:bg-[#E5E2DC] disabled:text-[#A8A29E] disabled:cursor-not-allowed text-white font-bold text-sm px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5 disabled:hover:translate-y-0"
            style={{ fontFamily: "Barlow, sans-serif" }}
          >
            Tovább
            <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canContinue}
            className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#2A2A2A] disabled:bg-[#E5E2DC] disabled:text-[#A8A29E] disabled:cursor-not-allowed text-white font-bold text-sm px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5 disabled:hover:translate-y-0"
            style={{ fontFamily: "Barlow, sans-serif" }}
          >
            <Send size={15} />
            Árajánlat kérése
          </button>
        )}
      </div>
    </div>
  );
}
