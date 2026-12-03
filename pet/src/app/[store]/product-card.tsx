import Link from "next/link";
import { PET_ICON, PET_TINT } from "@/components/pets";
import { formatTL } from "@/lib/format";
import type { CatalogCard } from "@/lib/storefront";
import { imageUrl } from "@/lib/uploads";
import { AddToCartButton } from "./cart";

export function ProductCard({ p, base }: { p: CatalogCard; base: string }) {
  const href = `${base}/urun/${p.id}`;
  const quickAdd = p.singleVariantId && p.singleUnit === "adet";
  const tint = PET_TINT[p.petType];
  const Icon = PET_ICON[p.petType];
  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(31,58,54,.35)] ${p.inStock ? "" : "opacity-75"}`}>
      <Link href={href} className={`relative m-2 mb-0 block aspect-square overflow-hidden rounded-[1.25rem] ${tint.bg}`}>
        {p.imagePath ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl(p.imagePath)!} alt={p.name} loading="lazy" className="size-full object-cover mix-blend-multiply transition duration-300 group-hover:scale-105" />
        ) : (
          <span className={`grid size-full place-items-center ${tint.fg}`}>
            <span className="grid size-24 place-items-center rounded-full bg-white/60 transition group-hover:scale-110 sm:size-28">
              <Icon className="size-14 sm:size-16" />
            </span>
          </span>
        )}
        {!p.inStock && <span className="absolute top-2.5 left-2.5 rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">Tükendi</span>}
        {p.inStock && p.discountPct != null && p.discountPct > 0 && (
          <span className="absolute top-2.5 left-2.5 -rotate-3 rounded-full bg-sun px-2.5 py-1 text-xs font-extrabold text-ink shadow-sm">
            {p.variantCount > 1 ? `%${p.discountPct}’e varan` : `%${p.discountPct}`} indirim
          </span>
        )}
        {p.inStock && quickAdd && p.singleStock <= 3 && (
          <span className="absolute right-2.5 bottom-2.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-brand-700 shadow-sm">Son {p.singleStock} adet!</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-3.5 pt-3 pb-3.5">
        {p.brand && <p className="text-[11px] font-extrabold tracking-wider text-ink/45 uppercase">{p.brand}</p>}
        <Link href={href} className="mt-0.5 line-clamp-2 text-[15px] leading-snug font-bold hover:text-brand-700">
          {p.name}
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <p className="leading-tight">
            {p.variantCount > 1 && <span className="block text-[11px] font-semibold text-ink/50">başlayan fiyatlarla</span>}
            {p.compareAt && p.compareAt > p.minPrice && <span className="block text-xs text-ink/40 line-through">{formatTL(p.compareAt)}</span>}
            <span className="font-display text-lg font-semibold">
              {formatTL(p.minPrice)}
              {p.singleUnit === "kg" && p.variantCount === 1 && <span className="font-sans text-xs font-semibold text-ink/50"> /kg</span>}
            </span>
          </p>
          {quickAdd ? (
            <AddToCartButton
              item={{ variantId: p.singleVariantId!, qty: 1, name: p.name, unit: "adet" }}
              disabled={!p.inStock}
              className="hop grid size-11 shrink-0 place-items-center rounded-full bg-brand-500 text-xl leading-none font-bold text-white shadow-[0_3px_0_0_var(--color-brand-700)] hover:bg-brand-600 disabled:bg-ink/15 disabled:text-ink/40 disabled:shadow-none"
              ariaLabel={`${p.name} sepete ekle`}
              compact
            />
          ) : (
            <Link
              href={href}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-ink ring-1 ring-ink/10 hover:bg-sun-100"
              aria-label={`${p.name} seçeneklerini gör`}
              title="Seçenekleri gör"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
