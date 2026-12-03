import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PET_TYPES, type PetType } from "@/db/schema";
import { CategoryIcon, CatIcon, PawLine, PeekingPets, PET_ICON, PET_TINT } from "@/components/pets";
import { formatTL, whatsappLink } from "@/lib/format";
import { PET_TYPE_LABELS } from "@/lib/labels";
import { getCatalog, getStoreCategories, getZones } from "@/lib/storefront";
import { JsonLd } from "@/components/json-ld";
import { getStoreCanonicalBase } from "@/lib/seo";
import { getStoreBase, getStoreBySlug } from "@/lib/tenant";
import { imageUrl } from "@/lib/uploads";
import { ProductCard } from "./product-card";


export async function generateMetadata({ params, searchParams }: PageProps<"/[store]">): Promise<Metadata> {
  const store = await getStoreBySlug((await params).store);
  if (!store) return {};
  const sp = await searchParams;
  const canonical = await getStoreCanonicalBase(store.id, store.slug);
  const cats = await getStoreCategories(store.id);
  const cat = typeof sp.kategori === "string" ? cats.find((c) => c.slug === sp.kategori) : undefined;
  // Arama sonuçları ve tür filtresi ince/yinelenen içerik: indekslenmesin, bağlantıları izlensin.
  const thin = (typeof sp.q === "string" && sp.q.trim() !== "") || typeof sp.tur === "string";
  const place = [store.district, store.city].filter(Boolean).join(", ");
  return {
    ...(cat
      ? {
          title: `${cat.name}${place ? ` — ${place}` : ""}`,
          description: `${store.name} ${cat.name.toLocaleLowerCase("tr")} ürünleri${place ? `, ${place}` : ""}. Online sipariş, adrese teslim veya gel-al.`,
        }
      : {}),
    alternates: { canonical: cat ? `${canonical}?kategori=${encodeURIComponent(cat.slug)}` : canonical },
    robots: thin ? { index: false, follow: true } : undefined,
  };
}

export default async function StoreHome({ params, searchParams }: PageProps<"/[store]">) {
  const store = await getStoreBySlug((await params).store);
  if (!store) notFound();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const pet = typeof sp.tur === "string" && (PET_TYPES as readonly string[]).includes(sp.tur) ? (sp.tur as PetType) : null;
  const catSlug = typeof sp.kategori === "string" ? sp.kategori : null;

  const [cats, zones] = await Promise.all([getStoreCategories(store.id), getZones(store.id)]);
  const cat = cats.find((c) => c.slug === catSlug) ?? null;
  const items = await getCatalog(store.id, { q, petType: pet, categoryId: cat?.id ?? null });
  const base = await getStoreBase(store.slug);
  const home = base || "/";

  const link = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams();
    const merged = { q: q || null, tur: pet, kategori: cat?.slug ?? null, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `${home}?${s}` : home;
  };
  const filtered = !!(q || pet || cat);
  const Heading = filtered ? "h1" : "h2";
  const minFee = zones.length ? Math.min(...zones.map((z) => z.fee)) : null;
  const maxFee = zones.length ? Math.max(...zones.map((z) => z.fee)) : null;
  const freeOver = zones.map((z) => z.freeOver).filter((x): x is number => x != null);

  const pets: PetType[] = ["kedi", "kopek", "kus", "balik", "kemirgen", "surungen"];
  const perks = [
    store.deliveryEnabled && {
      icon: "🛵",
      t: maxFee === 0 ? "Ücretsiz teslimat" : "Kapınıza teslimat",
      d: freeOver.length ? `${formatTL(Math.min(...freeOver))} üzeri ücretsiz` : minFee ? `${formatTL(minFee)}’den başlayan ücretle` : "Kendi kuryemizle",
    },
    store.pickupEnabled && { icon: "🏪", t: "Gel-al", d: "Siparişinizi mağazadan alın" },
    (store.payCashOnDelivery || store.payCardOnDelivery) && {
      icon: "💳",
      t: "Kapıda ödeme",
      d: [store.payCashOnDelivery && "nakit", store.payCardOnDelivery && "kart"].filter(Boolean).join(" veya "),
    },
    { icon: "🐾", t: "Mahallenizin petshopu", d: "Sorularınız için bize yazın" },
  ].filter(Boolean) as { icon: string; t: string; d: string }[];

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      {!filtered && <StoreJsonLd store={store} />}
      {!filtered && (
        <section className="relative overflow-hidden rounded-[2rem] bg-brand-500 text-white">
          <div className="bg-paws absolute inset-0 opacity-60 mix-blend-overlay" aria-hidden />
          <div className="relative grid items-end gap-4 md:grid-cols-[1.1fr_1fr]">
            <div className="px-6 pt-9 pb-6 sm:px-10 sm:pt-12 md:pb-12">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wide uppercase">
                <PawLine className="size-4" /> {store.district || store.city ? `${store.district || store.city}’de petshop` : "Online petshop"}
              </p>
              <h1 className="mt-3 text-3xl leading-[1.1] sm:text-5xl">{store.tagline || "Patili dostlarınız için ne ararsanız burada"}</h1>
              <p className="mt-3 max-w-md text-base text-white/90">Mama, kum, oyuncak, tasma, bakım ürünleri… Mahallenizdeki petshoptan, kapınıza kadar.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#urunler" className="btn bg-white text-brand-700 shadow-[0_3px_0_0_#00000026] hover:bg-cream">
                  Alışverişe başla
                </a>
                {store.whatsapp && (
                  <a href={whatsappLink(store.whatsapp)} target="_blank" rel="noopener" className="btn bg-ink/25 text-white ring-2 ring-white/40 hover:bg-ink/35">
                    Bize yazın
                  </a>
                )}
              </div>
            </div>
            <PeekingPets className="mx-auto -mb-px w-full max-w-sm px-6 md:max-w-none md:px-0 md:pr-6" />
          </div>
        </section>
      )}

      {!filtered && perks.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {perks.map((x) => (
            <li key={x.t} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-ink/8">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cream text-xl" aria-hidden>
                {x.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-extrabold">{x.t}</span>
                <span className="block text-xs leading-snug text-ink/60">{x.d}</span>
              </span>
            </li>
          ))}
        </ul>
      )}

      <form action={home} className="relative mt-5 md:hidden">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input name="q" defaultValue={q} placeholder="Mama, kum, tasma ara…" className="input rounded-full pl-10" aria-label="Ürün ara" />
      </form>

      <section className="mt-10" aria-label="Hayvan türü">
        <h2 className="text-2xl">Kimin için alışveriş yapıyorsunuz?</h2>
        <nav className="mt-4 flex gap-3 overflow-x-auto pb-2 sm:gap-5">
          {pets.map((t) => {
            const Icon = PET_ICON[t];
            const active = pet === t;
            return (
              <Link key={t} href={link({ tur: active ? null : t })} className="group flex w-20 shrink-0 flex-col items-center gap-2 sm:w-24" aria-current={active ? "true" : undefined}>
                <span
                  className={`grid size-16 place-items-center rounded-full transition sm:size-20 ${PET_TINT[t].bg} ${PET_TINT[t].fg} ${
                    active ? "ring-4 ring-ink" : "ring-2 ring-transparent group-hover:-translate-y-1 group-hover:ring-ink/15"
                  }`}
                >
                  <Icon className="size-9 sm:size-11" />
                </span>
                <span className={`text-center text-sm ${active ? "font-extrabold" : "font-semibold text-ink/75"}`}>{PET_TYPE_LABELS[t].split(" ")[0]}</span>
              </Link>
            );
          })}
        </nav>
      </section>

      {cats.length > 0 && (
        <nav className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Kategoriler">
          {cats.map((c) => {
            const active = cat?.id === c.id;
            return (
              <Link
                key={c.id}
                href={link({ kategori: active ? null : c.slug })}
                className={`flex shrink-0 items-center gap-2 rounded-full py-2 pr-4 pl-2.5 text-sm font-bold transition ${
                  active ? "bg-ink text-white" : "bg-white text-ink/80 ring-1 ring-ink/10 hover:ring-ink/25"
                }`}
              >
                <span className={`grid size-7 place-items-center rounded-full ${active ? "bg-white/15" : "bg-cream"}`}>
                  <CategoryIcon name={c.name} className="size-4" />
                </span>
                {c.name}
              </Link>
            );
          })}
        </nav>
      )}

      <div id="urunler" className="mt-8 flex scroll-mt-28 items-baseline justify-between gap-3">
        <Heading className="text-2xl">
          {q ? `“${q}” için sonuçlar` : (cat?.name ?? (pet ? `${PET_TYPE_LABELS[pet]} ürünleri` : "Raflarımızdan"))}
        </Heading>
        {filtered && (
          <Link href={home} className="shrink-0 text-sm font-bold text-brand-600 hover:underline">
            Filtreleri temizle ✕
          </Link>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-3xl bg-white px-6 py-14 text-center ring-1 ring-ink/8">
          <span className="grid size-20 place-items-center rounded-full bg-sun-100 text-[#c98a12]">
            <CatIcon className="size-11" />
          </span>
          <p className="mt-4 font-display text-xl">{filtered ? "Burada kimse yok… şimdilik" : "Raflarımız çok yakında dolacak!"}</p>
          <p className="mt-1 text-sm text-ink/60">{filtered ? "Aradığınız kriterlere uygun ürün bulamadık." : "Ürünlerimizi eklemeye devam ediyoruz."}</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} base={base} />
          ))}
        </div>
      )}
    </main>
  );
}

/** Google için mağaza bilgisi (schema.org/PetStore): ad, adres, telefon, saatler. */
async function StoreJsonLd({ store }: { store: NonNullable<Awaited<ReturnType<typeof getStoreBySlug>>> }) {
  const url = await getStoreCanonicalBase(store.id, store.slug);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "PetStore",
    name: store.name,
    url,
    description: store.tagline ?? store.about ?? undefined,
    image: store.logoPath ? new URL(imageUrl(store.logoPath)!, url).toString() : undefined,
    telephone: store.phone ? `+90${store.phone}` : undefined,
    email: store.email ?? undefined,
    address:
      store.address || store.city
        ? {
            "@type": "PostalAddress",
            streetAddress: store.address ?? undefined,
            addressLocality: store.district ?? undefined,
            addressRegion: store.city ?? undefined,
            addressCountry: "TR",
          }
        : undefined,
    // Serbest metin ("Her gün 09:00-21:00"); Google bunu açıklama olarak okur
    openingHours: store.workingHours ?? undefined,
    paymentAccepted: [store.payCashOnDelivery && "Nakit", store.payCardOnDelivery && "Kredi Kartı", store.payBankTransfer && "Havale"].filter(Boolean).join(", ") || undefined,
    currenciesAccepted: "TRY",
  };
  return <JsonLd data={data} />;
}
