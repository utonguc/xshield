import type { PetType } from "@/db/schema";

/*
 * xShield Pet çizimleri — hepsi satır içi SVG, renkleri currentColor/tema renkleriyle.
 * İkonlar 24x24, 1.8 kalınlıkta yuvarlak uçlu çizgi.
 */

type IconProps = { className?: string };

function Line({ className = "size-6", children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {children}
    </svg>
  );
}

// ── Hayvanlar ───────────────────────────────────────────────────────────────

export const CatIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M5 9.2V3.6l4.4 3a9 9 0 0 1 5.2 0l4.4-3v5.6c1 1.3 1.5 2.7 1.5 4.3 0 4.4-3.8 7-8.5 7s-8.5-2.6-8.5-7c0-1.6.5-3 1.5-4.3Z" />
    <circle cx="9" cy="12.6" r=".9" fill="currentColor" />
    <circle cx="15" cy="12.6" r=".9" fill="currentColor" />
    <path d="M11.2 15.2h1.6l-.8.9Z" fill="currentColor" />
    <path d="M2.5 14.5 7 15M2.8 17l4.3-.8M21.5 14.5 17 15M21.2 17l-4.3-.8" />
  </Line>
);

export const DogIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M7 7c1.5-2 8.5-2 10 0 1.5 2 1.8 5 1.5 7-.5 4.5-3 6.5-6.5 6.5s-6-2-6.5-6.5C5.2 12 5.5 9 7 7Z" />
    <path d="M7 7C5 5.5 2.8 6.5 2.6 9.5c-.2 2.5.9 4.5 3 4M17 7c2-1.5 4.2-.5 4.4 2.5.2 2.5-.9 4.5-3 4" />
    <circle cx="9.5" cy="11.5" r=".9" fill="currentColor" />
    <circle cx="14.5" cy="11.5" r=".9" fill="currentColor" />
    <ellipse cx="12" cy="14.8" rx="1.5" ry="1" fill="currentColor" />
    <path d="M12 15.8v1.4M10.6 18c.8.5 2 .5 2.8 0" />
  </Line>
);

export const BirdIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 14c0-5 4-8 8-8 2.5 0 4.5 1.5 5 4l3.5 1-3.5 1.3c-.5 4.2-4 6.7-8 6.7l-3 2 .5-3C5 17 4 15.8 4 14Z" />
    <circle cx="13.5" cy="9.8" r=".8" fill="currentColor" />
    <path d="M8 13c2 1.5 4 1.5 5.5 0" />
  </Line>
);

export const FishIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 12c3-5 9-6 13-3l5-3-1 6 1 6-5-3c-4 3-10 2-13-3Z" />
    <circle cx="8" cy="11" r=".9" fill="currentColor" />
    <path d="M11.5 9.3c1 1.6 1 3.8 0 5.4" />
  </Line>
);

export const HamsterIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="7.3" cy="7.6" r="2" />
    <circle cx="16.7" cy="7.6" r="2" />
    <path d="M4 15c0-5 3.5-8 8-8s8 3 8 8c0 3-3 5-8 5s-8-2-8-5Z" />
    <circle cx="9.5" cy="12.5" r=".9" fill="currentColor" />
    <circle cx="14.5" cy="12.5" r=".9" fill="currentColor" />
    <path d="M11.3 14.6h1.4l-.7.7Z" fill="currentColor" />
    <path d="M6.5 15.5c.7.4 1.5.4 2 0M15.5 15.5c.7.4 1.5.4 2 0" />
  </Line>
);

export const LizardIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3.5 19c3.5 0 4.5-3.5 7.5-3.5s4-3 7-4c2-.6 3-2 2.5-3.5-.5-1.5-2.5-1.5-3.5 0-1 1.5-2 2.5-4 3-3 .5-4.5 2.5-6.5 3" />
    <path d="M9.5 15.8 8 18M13 13.8l1 2.4M12 13.2l-1.4-2M16 11.5l.3-2.4" />
    <circle cx="19" cy="8.3" r=".5" fill="currentColor" />
  </Line>
);

export const PawLine = (p: IconProps) => (
  <Line {...p}>
    <ellipse cx="6.2" cy="9.6" rx="1.9" ry="2.4" />
    <ellipse cx="10" cy="5.8" rx="1.9" ry="2.5" />
    <ellipse cx="14.4" cy="5.8" rx="1.9" ry="2.5" />
    <ellipse cx="18" cy="9.8" rx="1.9" ry="2.4" />
    <path d="M12.1 11c-2.6 0-6 3.5-6 6.1 0 1.8 1.3 2.8 3 2.8 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.7 0 3-1 3-2.8 0-2.6-3.4-6.1-6-6.1Z" />
  </Line>
);

export const PET_ICON: Record<PetType, (p: IconProps) => React.ReactNode> = {
  kedi: CatIcon,
  kopek: DogIcon,
  kus: BirdIcon,
  balik: FishIcon,
  kemirgen: HamsterIcon,
  surungen: LizardIcon,
  genel: PawLine,
};

/** Hayvan türüne göre pastel zemin + vurgu rengi (kart ve yer tutucu için). */
export const PET_TINT: Record<PetType, { bg: string; fg: string }> = {
  kedi: { bg: "bg-sun-100", fg: "text-[#c98a12]" },
  kopek: { bg: "bg-brand-100", fg: "text-brand-600" },
  kus: { bg: "bg-sky-100", fg: "text-sky" },
  balik: { bg: "bg-sky-100", fg: "text-sky" },
  kemirgen: { bg: "bg-lilac-100", fg: "text-lilac" },
  surungen: { bg: "bg-mint-100", fg: "text-mint" },
  genel: { bg: "bg-mint-100", fg: "text-mint" },
};

// ── Kategori ikonları ───────────────────────────────────────────────────────

const BowlIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 12h18M4 12c0 4.4 3.6 7 8 7s8-2.6 8-7" />
    <circle cx="9" cy="9.3" r="1.1" />
    <circle cx="12.2" cy="8.2" r="1.1" />
    <circle cx="15.3" cy="9.4" r="1.1" />
  </Line>
);
const BoneIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M7 10.2C5.8 8.4 3 9 3 11c0 1 .6 1.5 1.2 1.5-.6 0-1.2.5-1.2 1.5 0 2 2.8 2.6 4 .8h10c1.2 1.8 4 1.2 4-.8 0-1-.6-1.5-1.2-1.5.6 0 1.2-.5 1.2-1.5 0-2-2.8-2.6-4-.8Z" />
  </Line>
);
const BallIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M4.6 9c4.6 2 10.2 2 14.8 0M4.6 15c4.6-2 10.2-2 14.8 0" />
  </Line>
);
const LeashIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="8" cy="14.5" r="4.5" />
    <circle cx="8" cy="20.2" r="1.1" />
    <path d="M11.4 11.6C14 8.8 16.4 6.6 19.5 4.5" />
    <path d="M19.5 4.5c-1.6-1.2-3.6.4-2.2 1.8" />
  </Line>
);
const CarrierIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3.5" y="9" width="17" height="10.5" rx="3" />
    <path d="M9 9V6.8a3 3 0 0 1 6 0V9M9 12.5v3.5M12 12.5v3.5M15 12.5v3.5" />
  </Line>
);
const BedIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 14.5c0-2 1.5-3.5 3-3.5h12c1.5 0 3 1.5 3 3.5V18H3Z" />
    <path d="M6.5 11c.3-1.8 2.3-3 5.5-3s5.2 1.2 5.5 3" />
  </Line>
);
const LitterIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 11h18l-1.8 8H4.8Z" />
    <path d="M8 8.5h.01M11.5 7.5h.01M15 8.6h.01M9.5 5.5h.01M13.5 5.2h.01" strokeWidth="2.4" />
  </Line>
);
const CanIcon = (p: IconProps) => (
  <Line {...p}>
    <ellipse cx="12" cy="6.5" rx="6" ry="2" />
    <path d="M6 6.5v11c0 1.1 2.7 2 6 2s6-.9 6-2v-11M6 11c0 1.1 2.7 2 6 2s6-.9 6-2" />
  </Line>
);
const CombIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3" y="7" width="18" height="4" rx="1.5" />
    <path d="M5.5 11v6M8.5 11v6M11.5 11v6M14.5 11v6M17.5 11v4" />
  </Line>
);
const BottleIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M9.5 3h5v3h-5Z" />
    <path d="M8 6h8c1 0 2 1 2 2v11c0 1-1 2-2 2H8c-1 0-2-1-2-2V8c0-1 1-2 2-2Z" />
    <path d="M12 11c-1.4 1.8-2 2.9-2 3.8a2 2 0 0 0 4 0c0-.9-.6-2-2-3.8Z" />
  </Line>
);

/** Kategori adındaki anahtar kelimeye göre ikon seçer. */
export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const n = name.toLocaleLowerCase("tr");
  const I =
    n.includes("kum") ? LitterIcon
    : n.includes("konserve") || n.includes("yaş") ? CanIcon
    : n.includes("ödül") || n.includes("atıştır") ? BoneIcon
    : n.includes("mama") && n.includes("kab") ? BowlIcon
    : n.includes("mama") ? BowlIcon
    : n.includes("oyuncak") ? BallIcon
    : n.includes("tasma") || n.includes("gezdir") ? LeashIcon
    : n.includes("taşıma") || n.includes("çanta") ? CarrierIcon
    : n.includes("yatak") || n.includes("kulübe") ? BedIcon
    : n.includes("parfüm") || n.includes("şampuan") ? BottleIcon
    : n.includes("bakım") || n.includes("hijyen") || n.includes("tarak") ? CombIcon
    : n.includes("akvaryum") || n.includes("balık") ? FishIcon
    : n.includes("kuş") ? BirdIcon
    : n.includes("kemirgen") ? HamsterIcon
    : PawLine;
  return <I className={className} />;
}

// ── Büyük çizimler ──────────────────────────────────────────────────────────

/** Kartın alt kenarından bakan köpek ve kedi (vitrin ve tanıtım sayfası başlığı). */
export function PeekingPets({ className = "" }: { className?: string }) {
  const ink = "#2b2118";
  return (
    <svg viewBox="0 70 320 122" className={className} aria-hidden>
      {/* Köpek */}
      <g>
        <path d="M52 102c-20-6-30 28-20 62 6 18 26 14 30-6 4-18 6-48-10-56Z" fill="#8b5a2b" />
        <path d="M168 102c20-6 30 28 20 62-6 18-26 14-30-6-4-18-6-48 10-56Z" fill="#8b5a2b" />
        <ellipse cx="110" cy="150" rx="64" ry="62" fill="#d9a066" />
        <path d="M78 104c10-8 22-8 28 0-6 10-22 12-28 0Z" fill="#c48a52" />
        <ellipse cx="110" cy="166" rx="32" ry="24" fill="#f6e3c8" />
        <circle cx="88" cy="134" r="7" fill={ink} />
        <circle cx="132" cy="134" r="7" fill={ink} />
        <circle cx="90.5" cy="131.5" r="2.4" fill="#fff" />
        <circle cx="134.5" cy="131.5" r="2.4" fill="#fff" />
        <ellipse cx="110" cy="153" rx="11" ry="8" fill={ink} />
        <path d="M110 161v8M99 171c6 6 16 6 22 0" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M104 174c0 9 12 9 12 0" fill="#f28b8b" />
        <ellipse cx="72" cy="150" rx="8" ry="5" fill="#f2a5a5" opacity=".55" />
        <ellipse cx="148" cy="150" rx="8" ry="5" fill="#f2a5a5" opacity=".55" />
      </g>
      {/* Kedi */}
      <g>
        <path d="M186 132l2-56 38 32Z" fill="#f4a259" />
        <path d="M290 132l-2-56-38 32Z" fill="#f4a259" />
        <path d="M193 115l1-28 19 16Z" fill="#f7c1b4" />
        <path d="M283 115l-1-28-19 16Z" fill="#f7c1b4" />
        <ellipse cx="238" cy="156" rx="58" ry="52" fill="#f4a259" />
        <path d="M230 108c2 8 2 14 0 20M238 106v22M246 108c-2 8-2 14 0 20" stroke="#d9822b" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="238" cy="172" rx="26" ry="18" fill="#fde8d2" />
        <ellipse cx="218" cy="148" rx="6.5" ry="9" fill={ink} />
        <ellipse cx="258" cy="148" rx="6.5" ry="9" fill={ink} />
        <circle cx="220" cy="144.5" r="2.3" fill="#fff" />
        <circle cx="260" cy="144.5" r="2.3" fill="#fff" />
        <path d="M232 163h12l-6 7Z" fill="#e88b8b" />
        <path d="M238 170c-2 6-8 7-11 3M238 170c2 6 8 7 11 3" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M200 166l-24-4M200 173l-24 3M276 166l24-4M276 173l24 3" stroke={ink} strokeWidth="2" strokeLinecap="round" opacity=".55" />
      </g>
      {/* Kenara tutunan patiler */}
      <ellipse cx="74" cy="188" rx="17" ry="11" fill="#d9a066" />
      <ellipse cx="146" cy="188" rx="17" ry="11" fill="#d9a066" />
      <ellipse cx="208" cy="188" rx="15" ry="10" fill="#f4a259" />
      <ellipse cx="268" cy="188" rx="15" ry="10" fill="#f4a259" />
      <path d="M68 184v6M74 183v7M80 184v6M140 184v6M146 183v7M152 184v6M203 185v5M208 184v6M213 185v5M263 185v5M268 184v6M273 185v5" stroke="#00000033" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Dalgalı ayraç (bölümler arasında). */
export function Wave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className={`block w-full ${flip ? "rotate-180" : ""} ${className}`} aria-hidden>
      <path d="M0 24c120 18 240 18 360 0s240-18 360 0 240 18 360 0 240-18 360 0v24H0Z" fill="currentColor" />
    </svg>
  );
}
