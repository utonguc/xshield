"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { variantId: string; qty: number; name: string; unit: "adet" | "kg" };

type CartCtx = {
  slug: string;
  base: string;
  items: CartItem[];
  ready: boolean;
  add: (item: CartItem) => void;
  setQty: (variantId: string, qty: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);

const keyFor = (slug: string) => `pet-cart:${slug}`;

function load(slug: string): CartItem[] {
  try {
    const raw = localStorage.getItem(keyFor(slug));
    const parsed = raw ? (JSON.parse(raw) as CartItem[]) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.variantId === "string" && i.qty > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ slug, base, children }: { slug: string; base: string; children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Sepet tarayıcıda saklanır; sunucu render'ında boş başlar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(load(slug));
    setReady(true);
    const onStorage = (e: StorageEvent) => e.key === keyFor(slug) && setItems(load(slug));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [slug]);

  const persist = useCallback(
    (next: CartItem[]) => {
      setItems(next);
      try {
        localStorage.setItem(keyFor(slug), JSON.stringify(next));
      } catch {
        // gizli sekme vb. — sepet yalnızca bu sayfada yaşar
      }
    },
    [slug],
  );

  const value = useMemo<CartCtx>(
    () => ({
      slug,
      base,
      items,
      ready,
      count: items.reduce((s, i) => s + (i.unit === "kg" ? 1 : i.qty), 0),
      add: (item) => {
        const i = items.findIndex((x) => x.variantId === item.variantId);
        persist(i >= 0 ? items.map((x, j) => (j === i ? { ...x, qty: Math.round((x.qty + item.qty) * 1000) / 1000 } : x)) : [...items, item]);
      },
      setQty: (id, qty) => persist(qty > 0 ? items.map((x) => (x.variantId === id ? { ...x, qty } : x)) : items.filter((x) => x.variantId !== id)),
      remove: (id) => persist(items.filter((x) => x.variantId !== id)),
      clear: () => persist([]),
    }),
    [slug, base, items, ready, persist],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

export function CartButton() {
  const { base, count } = useCart();
  return (
    <Link href={`${base}/sepet`} className="relative inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_#10241f] hover:bg-ink-soft">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden>
        <path d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2m6 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="hidden sm:inline">Sepet</span>
      {count > 0 && <span className="absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-sun text-xs font-extrabold text-ink ring-2 ring-paper">{count}</span>}
    </Link>
  );
}

export function AddToCartButton({
  item,
  disabled,
  className = "btn-primary w-full",
  children = "Sepete ekle",
  compact = false,
  ariaLabel,
}: {
  item: CartItem;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  /** Yuvarlak "+" düğme (ürün kartı) */
  compact?: boolean;
  ariaLabel?: string;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const label = disabled ? "Tükendi" : added ? "Eklendi ✓" : children;
  return (
    <button
      type="button"
      disabled={disabled}
      className={className}
      aria-label={compact ? (disabled ? "Tükendi" : ariaLabel) : undefined}
      title={compact ? (disabled ? "Tükendi" : "Sepete ekle") : undefined}
      onClick={() => {
        add(item);
        setAdded(true);
        setTimeout(() => setAdded(false), 1400);
      }}
    >
      {compact ? (
        added ? (
          <span aria-hidden>✓</span>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="size-5" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
        )
      ) : (
        label
      )}
      {compact && (
        <span className="sr-only" role="status">
          {added ? "Sepete eklendi" : ""}
        </span>
      )}
    </button>
  );
}
