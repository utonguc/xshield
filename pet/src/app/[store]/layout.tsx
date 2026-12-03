import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/analytics";
import { PawIcon } from "@/components/logo";
import { Wave } from "@/components/pets";
import { getPlatformAnalytics } from "@/lib/analytics";
import { displayPhone, whatsappLink } from "@/lib/format";
import { LEGAL_LABELS } from "@/lib/labels";
import { getLegalKinds } from "@/lib/storefront";
import { getStoreCanonicalBase } from "@/lib/seo";
import { getStoreBase, getStoreBySlug } from "@/lib/tenant";
import { imageUrl } from "@/lib/uploads";
import { CartButton, CartProvider } from "./cart";

export async function generateMetadata({ params }: LayoutProps<"/[store]">): Promise<Metadata> {
  const store = await getStoreBySlug((await params).store);
  if (!store) return {};
  const place = [store.district, store.city].filter(Boolean).join(", ");
  const canonical = await getStoreCanonicalBase(store.id, store.slug);
  return {
    title: { default: `${store.name}${place ? ` — ${place}` : ""} | Online Petshop`, template: `%s | ${store.name}` },
    description: store.tagline ?? `${store.name}${place ? `, ${place}` : ""} online petshop: kedi ve köpek maması, kum, oyuncak, tasma, aksesuar. Adrese teslim veya gel-al.`,
    // Görseller ve göreli adresler mağazanın asıl adresine göre çözülsün
    metadataBase: new URL(canonical.endsWith("/") ? canonical : canonical + "/"),
    openGraph: {
      siteName: store.name,
      type: "website",
      locale: "tr_TR",
      images: store.logoPath ? [new URL(imageUrl(store.logoPath)!, canonical).toString()] : undefined,
    },
    // Mağazanın kendi Search Console doğrulaması (kendi alan adı veya platform adresindeki URL öneki mülkü)
    verification: store.gscVerification ? { google: store.gscVerification } : undefined,
    robots: store.status === "active" ? undefined : { index: false, follow: false },
  };
}

export default async function StoreLayout({ children, params }: LayoutProps<"/[store]">) {
  const store = await getStoreBySlug((await params).store);
  if (!store) notFound();
  if (store.status !== "active")
    return (
      <main className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <h1 className="text-2xl font-bold">{store.name}</h1>
          <p className="mt-2 text-ink/65">Bu mağaza geçici olarak hizmet dışıdır.</p>
        </div>
      </main>
    );

  const [legal, base, platform] = await Promise.all([getLegalKinds(store.id), getStoreBase(store.slug), getPlatformAnalytics()]);
  // Mağazanın kendi GA'sı her zaman; platformun GA'sı yalnızca platform adresinde (kendi alan adında değil).
  const gaIds = [store.gaMeasurementId, base ? platform.gaId : null].filter((x): x is string => !!x);
  const privacyKind = legal.includes("gizlilik") ? "gizlilik" : legal.includes("kvkk") ? "kvkk" : null;

  return (
    <CartProvider slug={store.slug} base={base}>
      <Analytics gaIds={gaIds} privacyHref={privacyKind ? `${base}/sayfa/${privacyKind}` : null} />
      <div className="flex min-h-dvh flex-col bg-paper">
        <div className="bg-ink text-xs text-white/85">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5">
            <p className="truncate">
              🐾 {store.deliveryEnabled ? "Mahallenize kendi kuryemizle teslimat" : "Mağazadan teslim"}
              {store.payCashOnDelivery && " · Kapıda ödeme"}
            </p>
            {store.phone && (
              <a href={`tel:0${store.phone}`} className="hidden shrink-0 font-bold text-sun hover:underline sm:block">
                {displayPhone(store.phone)}
              </a>
            )}
          </div>
        </div>
        <header className="sticky top-0 z-30 border-b-2 border-ink/5 bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
            <Link href={base || "/"} className="group flex min-w-0 items-center gap-3">
              {store.logoPath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl(store.logoPath)!} alt="" className="size-12 rounded-2xl object-cover ring-2 ring-white shadow-md" />
              ) : (
                <span className="grid size-12 shrink-0 -rotate-6 place-items-center rounded-2xl bg-brand-500 text-white shadow-[0_3px_0_0_var(--color-brand-700)] transition group-hover:rotate-0">
                  <PawIcon className="size-7" />
                </span>
              )}
              <span className="min-w-0">
                <span className="font-display block truncate text-xl leading-tight font-semibold">{store.name}</span>
                {(store.district || store.city) && (
                  <span className="block truncate text-xs font-semibold text-ink/55">📍 {[store.district, store.city].filter(Boolean).join(", ")}</span>
                )}
              </span>
            </Link>
            <form action={base || "/"} className="relative ml-auto hidden max-w-sm flex-1 md:block">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input name="q" placeholder="Mama, kum, tasma ara…" className="input rounded-full pl-10" aria-label="Ürün ara" />
            </form>
            <div className="ml-auto flex items-center gap-2 md:ml-0">
              {store.whatsapp && (
                <a
                  href={whatsappLink(store.whatsapp)}
                  target="_blank"
                  rel="noopener"
                  className="btn hidden bg-[#25d366] px-4 text-white shadow-[0_3px_0_0_#1a9e4b] hover:brightness-105 sm:inline-flex"
                  title="WhatsApp ile yazın"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" />
                  </svg>
                  WhatsApp
                </a>
              )}
              <CartButton />
            </div>
          </div>
        </header>

        {!store.acceptingOrders && (
          <div className="bg-sun-100 px-4 py-2 text-center text-sm font-semibold text-ink">
            😴 Mağazamız şu anda online sipariş almıyor. Ürünleri inceleyebilirsiniz.
          </div>
        )}

        <div className="flex-1">{children}</div>

        <footer className="mt-20 text-cream">
          <Wave className="h-8" />
          <div className="bg-paws bg-cream text-ink">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 pb-10 text-sm sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-semibold">{store.name}</p>
                {store.about && <p className="mt-2 leading-relaxed text-ink/70">{store.about}</p>}
              </div>
              <div className="space-y-1.5 text-ink/75">
                <p className="font-display text-base font-semibold text-ink">Bize ulaşın</p>
                {store.address && <p>📍 {[store.address, store.district, store.city].filter(Boolean).join(", ")}</p>}
                {store.phone && (
                  <p>
                    📞{" "}
                    <a href={`tel:0${store.phone}`} className="font-semibold hover:underline">
                      {displayPhone(store.phone)}
                    </a>
                  </p>
                )}
                {store.email && <p>✉️ {store.email}</p>}
                {store.workingHours && <p>🕘 {store.workingHours}</p>}
              </div>
              <div className="space-y-1.5">
                <p className="font-display text-base font-semibold">Bilgilendirme</p>
                {legal.map((k) => (
                  <p key={k}>
                    <Link href={`${base}/sayfa/${k}`} className="text-ink/70 hover:text-ink hover:underline">
                      {LEGAL_LABELS[k]}
                    </Link>
                  </p>
                ))}
                {store.companyTitle && (
                  <p className="pt-2 text-xs text-ink/50">
                    {store.companyTitle}
                    {store.taxOffice && ` · ${store.taxOffice} V.D.`}
                    {store.taxNumber && ` · ${store.taxNumber}`}
                  </p>
                )}
              </div>
            </div>
            <p className="border-t-2 border-ink/5 py-4 text-center text-xs text-ink/45">
              <a href={process.env.APP_URL ?? "/"} className="font-semibold hover:text-ink">
                xShield Pet
              </a>{" "}
              altyapısıyla 🐾
            </p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
