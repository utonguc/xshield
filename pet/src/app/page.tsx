import Link from "next/link";
import { connection } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { tenants } from "@/db/schema";
import { Logo, PawIcon } from "@/components/logo";
import { CategoryIcon, CatIcon, DogIcon, PawLine, PeekingPets, Wave } from "@/components/pets";

const FEATURES: { t: string; d: string; icon: React.ReactNode; tone: string }[] = [
  {
    t: "Kendi online mağazanız",
    d: "Telefonda kusursuz çalışan vitrin. Linkinizi WhatsApp’ta, Instagram’da paylaşın; isterseniz kendi alan adınızı bağlayın.",
    icon: <PawLine className="size-7" />,
    tone: "bg-brand-100 text-brand-600",
  },
  {
    t: "Barkodlu kasa",
    d: "Telefon kamerası ya da barkod okuyucuyla satış. Mağazada satılan mama online stoktan da anında düşer.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-7" aria-hidden>
        <path d="M4 5v14M7 5v14M10.5 5v14M14 5v14M16.5 5v14M20 5v14" />
      </svg>
    ),
    tone: "bg-sun-100 text-[#c98a12]",
  },
  {
    t: "Stok ve SKT takibi",
    d: "Mal kabul, sayım, fire. Azalan ürünler ve son kullanma tarihi yaklaşan mamalar için zamanında uyarı.",
    icon: <CategoryIcon name="mama" className="size-7" />,
    tone: "bg-mint-100 text-mint",
  },
  {
    t: "Kendi kuryenizle teslimat",
    d: "Mahalle mahalle teslimat ücreti. Kuryeniz siparişi telefonundan görür, yol tarifi alır, “teslim ettim” der.",
    icon: <CategoryIcon name="taşıma" className="size-7" />,
    tone: "bg-sky-100 text-sky",
  },
  {
    t: "Barkodu okut, ürün gelsin",
    d: "Bir mamayı başka bir petshop daha önce eklediyse ürün adı ve markası kendiliğinden dolar.",
    icon: <CategoryIcon name="ödül" className="size-7" />,
    tone: "bg-lilac-100 text-lilac",
  },
  {
    t: "Açık mama, gramajlar",
    d: "Kiloyla satış, 1 kg / 3 kg / 15 kg seçenekleri, indirimli fiyat. Petshop raflarına göre tasarlandı.",
    icon: <CatIcon className="size-7" />,
    tone: "bg-brand-100 text-brand-600",
  },
];

const DEMO_SLUG = "patiler-demo";

export default async function Landing() {
  await connection();
  // Örnek mağaza linki yalnızca demo mağaza kuruluysa (npm run db:seed) gösterilir.
  const [demo] = await db.select({ id: tenants.id }).from(tenants).where(eq(tenants.slug, DEMO_SLUG)).limit(1);
  return (
    <div className="bg-paper">
      <div className="bg-paws">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <Logo />
          <nav className="flex items-center gap-2">
            <Link href="/giris" className="btn-ghost">
              Giriş
            </Link>
            <Link href="/kayit" className="btn-primary">
              Mağaza aç
            </Link>
          </nav>
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-8 pb-16 md:grid-cols-2 md:pt-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-sun-100 px-3.5 py-1.5 text-sm font-bold text-ink">
              <PawIcon className="size-4 text-brand-500" /> Petshoplar için, petshopçularla birlikte
            </p>
            <h1 className="mt-5 text-4xl leading-[1.05] text-balance sm:text-6xl">
              Mahallenin petshopu artık <span className="text-brand-500">internette de</span> açık.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-ink/70">
              Rafınızda ne varsa vitrininizde o. Kasada satılan kum torbası online’da da düşer; kurye mahalleye çıkar, mama kapıya gelir.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kayit" className="btn-primary px-7 py-3.5 text-base">
                Mağazanızı açın
              </Link>
              {demo ? (
                <Link href={`/${DEMO_SLUG}`} className="btn-ghost px-7 py-3.5 text-base">
                  Örnek mağazaya bakın
                </Link>
              ) : (
                <Link href="/giris" className="btn-ghost px-7 py-3.5 text-base">
                  Panele giriş
                </Link>
              )}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -top-6 -left-6 size-24 rounded-full bg-sun/60 blur-2xl" aria-hidden />
            <div className="absolute -right-4 bottom-10 size-32 rounded-full bg-mint/30 blur-2xl" aria-hidden />
            <PeekingPets className="relative z-10 mx-auto -mb-3 w-3/4" />
            <div className="relative rounded-[2rem] bg-white p-5 shadow-[0_20px_50px_-20px_rgba(31,58,54,.45)] ring-1 ring-ink/10">
              <div className="flex items-center gap-3 border-b-2 border-ink/5 pb-4">
                <span className="grid size-11 -rotate-6 place-items-center rounded-2xl bg-brand-500 text-white">
                  <PawIcon className="size-6" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">Patiler Petshop</p>
                  <p className="text-xs font-semibold text-ink/50">📍 Kadıköy, İstanbul</p>
                </div>
                <span className="ml-auto rounded-full bg-mint-100 px-2.5 py-1 text-xs font-bold text-mint">Açık</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { n: "Yetişkin Kedi Maması · 3 kg", p: "649,90 ₺", s: "12 adet", tint: "bg-sun-100 text-[#c98a12]", I: CatIcon },
                  { n: "Bentonit Kedi Kumu · 10 L", p: "229,00 ₺", s: "Son 3!", tint: "bg-sun-100 text-[#c98a12]", I: CatIcon },
                  { n: "Göğüs Tasması · M", p: "349,00 ₺", s: "7 adet", tint: "bg-brand-100 text-brand-600", I: DogIcon },
                ].map(({ n, p, s, tint, I }) => (
                  <li key={n} className="flex items-center gap-3 rounded-2xl bg-cream/60 p-2.5">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tint}`}>
                      <I className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{n}</span>
                      <span className={`text-xs font-semibold ${s.startsWith("Son") ? "text-brand-600" : "text-ink/50"}`}>{s}</span>
                    </span>
                    <span className="font-display font-semibold">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white">
                <span className="text-lg" aria-hidden>
                  🛎️
                </span>
                <span className="flex-1">
                  <span className="font-bold">Yeni sipariş #1043</span> · Moda
                </span>
                <span className="font-display font-semibold text-sun">878,90 ₺</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="text-cream">
        <Wave className="h-8" />
      </div>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl sm:text-4xl">Dükkânın ihtiyacı olan her şey, tek yerde</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-ink/65">Ayrı ayrı program, Excel ve WhatsApp listesi yok. Satış, stok ve teslimat aynı ekranda.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.t} className="rounded-3xl bg-white p-6 ring-1 ring-ink/8 transition hover:-translate-y-1">
                <span className={`grid size-14 place-items-center rounded-2xl ${f.tone}`}>{f.icon}</span>
                <h3 className="mt-4 text-xl">{f.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="text-cream">
        <Wave className="h-8" flip />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl sm:text-4xl">Bir çay içimi sürede yayında ☕</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ["Mağazanızı açın", "Mağaza adınızı ve adresinizi seçin. Mama, kum, oyuncak gibi kategoriler hazır gelir.", "bg-brand-500"],
            ["Raflarınızı okutun", "Barkodu okutun, fiyatı ve stoğu girin. Ürün fotoğrafını telefonla çekin.", "bg-sun"],
            ["Linki paylaşın", "Teslimat yaptığınız mahalleleri seçin, mağaza linkinizi müşterilerinize gönderin.", "bg-mint"],
          ].map(([t, d, c], i) => (
            <li key={t} className="relative rounded-3xl bg-white p-6 pt-10 ring-1 ring-ink/8">
              <span className={`font-display absolute -top-6 left-6 grid size-12 -rotate-6 place-items-center rounded-2xl text-2xl font-semibold text-white ${c}`}>
                {i + 1}
              </span>
              <h3 className="text-xl">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{d}</p>
            </li>
          ))}
        </ol>
        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-center text-white">
          <div className="bg-paws absolute inset-0 opacity-30 invert" aria-hidden />
          <h2 className="relative text-3xl sm:text-4xl">Müşterileriniz sizi zaten tanıyor.</h2>
          <p className="relative mt-2 text-white/75">Şimdi mamalarını gece 11’de de sipariş edebilsinler.</p>
          <Link href="/kayit" className="btn-primary relative mt-7 px-8 py-3.5 text-base">
            Hemen başlayın
          </Link>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-ink/50">
        © {new Date().getFullYear()} xShield ·{" "}
        <a href="https://xshield.com.tr" className="hover:text-ink hover:underline">
          xshield.com.tr
        </a>
      </footer>
    </div>
  );
}
