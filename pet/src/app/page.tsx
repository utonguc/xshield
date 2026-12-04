import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Analytics } from "@/components/analytics";
import { JsonLd } from "@/components/json-ld";
import { Logo } from "@/components/logo";
import { BirdIcon, CatIcon, DogIcon, FishIcon, HamsterIcon, LizardIcon, PeekingPets, Wave } from "@/components/pets";
import { getPlatformAnalytics } from "@/lib/analytics";
import { whatsappLink } from "@/lib/format";
import { appUrl } from "@/lib/seo";

/*
 * Tanıtım sayfası (pet.xshield.com.tr). Vitrinle aynı görsel dil: krem zemin, mercan,
 * Baloo 2 başlıklar, kedi-köpek çizimleri. Görseller ürünün gerçek ekran görüntüleri
 * (public/tanitim), örnek "Patiler Petshop" demo mağazasından alındı.
 */

const TITLE = "xShield Pet | Petshop programı: online mağaza, barkodlu kasa, stok takibi";
const DESCRIPTION =
  "Petshopunuz için online mağaza, barkodlu kasa ve stok takibi tek uygulamada. Dükkânda satılan ürün internetteki stoktan da düşer, mamaların son kullanma tarihi takip edilir, siparişi kendi kuryeniz götürür. 30 gün ücretsiz deneyin.";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const { gscToken } = await getPlatformAnalytics();
  const url = `${appUrl()}/`;
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: ["petshop programı", "petshop yazılımı", "petshop online mağaza", "petshop stok takibi", "petshop kasa programı", "pet shop e-ticaret"],
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "tr_TR", url, siteName: "xShield Pet", title: TITLE, description: DESCRIPTION, images: [`${appUrl()}/tanitim/vitrin.jpg`] },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
    verification: gscToken ? { google: gscToken } : undefined,
  };
}

const FAQ: [string, string][] = [
  [
    "Bilgisayarla aram iyi değil, kurabilir miyim?",
    "Kayıt olduğunuz anda mağazanız açılır, kategoriler hazır gelir. Ürünleri barkod okutarak eklersiniz. Başka bir petshop aynı ürünü daha önce eklediyse adı ve markası kendiliğinden dolar. İsterseniz ürün girişini biz yaparız.",
  ],
  ["Barkod okuyucu almam gerekiyor mu?", "Hayır. Android telefonun kamerası barkod okur. USB ya da Bluetooth barkod okuyucunuz varsa o da ayarsız çalışır."],
  [
    "Online ödemeyi nasıl alacağım?",
    "Kapıda nakit, kapıda kart (kuryenin POS cihazı) ve havale/EFT hazır. Kendi sanal POS'unuzu bağlama özelliği yolda. Para bizim hesabımızdan geçmez, doğrudan size gelir.",
  ],
  ["Faturayı kim kesiyor?", "Siz, kendi e-fatura ya da e-arşiv sisteminizden. Biz sipariş ve tutar bilgisini düzenli tutarız."],
  [
    "KVKK ve mesafeli satış sözleşmesi ne olacak?",
    "Metinlerinizi panelden girersiniz. Sipariş sırasında müşteriye gösterilir ve onayı alınır. Metinlerin içeriği mağaza sahibinin sorumluluğundadır.",
  ],
  [
    "Kendi alan adımı kullanabilir miyim?",
    "Profesyonel pakette evet. www.dukkaniniz.com adresini bağlarsınız, mağazanız o adresten açılır. Eklenecek DNS kayıtlarını panel adım adım gösterir.",
  ],
  ["Canlı hayvan satabilir miyim?", "Hayır. Platform mama, kum, aksesuar ve bakım ürünleri gibi evcil hayvan ürünleri içindir."],
  ["Bırakmak istersem ne olur?", "Yıllık paketin sonunda yenilemezsiniz, o kadar. Taahhüt yok."],
];

const PETS = [
  { Icon: CatIcon, label: "Kedi", bg: "bg-sun-100", fg: "text-[#c98a12]" },
  { Icon: DogIcon, label: "Köpek", bg: "bg-brand-100", fg: "text-brand-600" },
  { Icon: BirdIcon, label: "Kuş", bg: "bg-sky-100", fg: "text-sky" },
  { Icon: FishIcon, label: "Balık", bg: "bg-sky-100", fg: "text-sky" },
  { Icon: HamsterIcon, label: "Kemirgen", bg: "bg-lilac-100", fg: "text-lilac" },
  { Icon: LizardIcon, label: "Sürüngen", bg: "bg-mint-100", fg: "text-mint" },
];

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={`size-5 shrink-0 ${className}`} aria-hidden>
      <path fillRule="evenodd" clipRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z" />
    </svg>
  );
}

/** Telefon çerçevesi içinde ekran görüntüsü. */
function Phone({ src, alt, className = "", eager = false, crop = "aspect-[9/17]" }: { src: string; alt: string; className?: string; eager?: boolean; crop?: string }) {
  return (
    <div className={`rounded-[2.4rem] bg-ink p-2.5 shadow-[0_24px_50px_-20px_rgba(31,58,54,.55)] ${className}`}>
      <div className={`overflow-hidden rounded-[1.9rem] bg-paper ${crop}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={780} height={1688} loading={eager ? "eager" : "lazy"} className="size-full object-cover object-top" />
      </div>
    </div>
  );
}

/** Tarayıcı penceresi içinde ekran görüntüsü (adres çubuğu ile). */
function Browser({ src, alt, url, className = "" }: { src: string; alt: string; url: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-24px_rgba(31,58,54,.45)] ring-1 ring-ink/10 ${className}`}>
      <div className="flex items-center gap-3 border-b border-ink/8 bg-cream/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
        </span>
        <span className="truncate rounded-full bg-white px-3 py-1 text-xs text-ink/55 ring-1 ring-ink/8">{url}</span>
      </div>
      <div className="aspect-[16/9] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={2560} height={1600} loading="lazy" className="size-full object-cover object-top" />
      </div>
    </div>
  );
}

function Feature({
  title,
  text,
  points,
  media,
  flip = false,
  tint,
}: {
  title: string;
  text: string;
  points: string[];
  media: React.ReactNode;
  flip?: boolean;
  tint: string;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-2" : ""}>
        <h3 className="text-3xl leading-tight sm:text-4xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{text}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex gap-3 font-semibold">
              <Check className={tint} />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={flip ? "lg:order-1" : ""}>{media}</div>
    </div>
  );
}

export default async function Landing() {
  await connection(); // satış iletişim bilgisi ve etiketler çalışma anında okunur
  const salesWhatsapp = process.env.SALES_WHATSAPP?.trim() || null;
  const salesEmail = process.env.SALES_EMAIL?.trim() || "info@xshield.com.tr";
  const { gaId } = await getPlatformAnalytics();
  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "xShield Pet",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${appUrl()}/`,
    description: DESCRIPTION,
    inLanguage: "tr",
    screenshot: `${appUrl()}/tanitim/panel.jpg`,
    publisher: { "@type": "Organization", name: "xShield", url: "https://xshield.com.tr", email: salesEmail },
    offers: [
      { "@type": "Offer", name: "Esnaf (yıllık)", price: "7200", priceCurrency: "TRY" },
      { "@type": "Offer", name: "Profesyonel (yıllık)", price: "14400", priceCurrency: "TRY" },
    ],
  };

  return (
    <div className="overflow-x-clip bg-paper">
      <JsonLd data={softwareLd} />
      <Analytics gaIds={gaId ? [gaId] : []} />

      {/* Üst menü */}
      <header className="sticky top-0 z-40 border-b border-ink/6 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Logo />
          <nav className="flex items-center gap-1 text-sm font-bold sm:gap-2">
            <a href="#ozellikler" className="hidden rounded-full px-3 py-2 hover:bg-cream md:inline">
              Özellikler
            </a>
            <a href="#fiyatlar" className="hidden rounded-full px-3 py-2 hover:bg-cream md:inline">
              Fiyatlar
            </a>
            <a href="#sorular" className="hidden rounded-full px-3 py-2 hover:bg-cream md:inline">
              Sorular
            </a>
            <Link href="/giris" className="rounded-full px-3 py-2 hover:bg-cream">
              Giriş
            </Link>
            <Link href="/kayit" className="btn-primary">
              Ücretsiz dene
            </Link>
          </nav>
        </div>
      </header>

      {/* Açılış */}
      <section className="relative bg-paws">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-6 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-brand-600 shadow-sm ring-1 ring-brand-100">
              <CatIcon className="size-4" /> Petshoplar için hazırlandı
            </span>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl">
              Petshopunuz <span className="text-brand-500">internette de</span> açık olsun.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Online mağaza, barkodlu kasa ve stok takibi tek uygulamada. Dükkânda sattığınız ürün internetteki stoktan da düşer, siz ayrıca bir şey
              yapmazsınız.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kayit" className="btn-primary px-7 py-3.5 text-base">
                30 gün ücretsiz dene
              </Link>
              <a href="#ozellikler" className="btn-ghost px-7 py-3.5 text-base">
                Nasıl çalışır?
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink-soft">
              <li className="flex items-center gap-1.5">
                <Check className="size-4 text-mint" /> Kart bilgisi istemiyoruz
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="size-4 text-mint" /> Satıştan komisyon yok
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="size-4 text-mint" /> Telefondan yönetilir
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute top-6 -left-4 hidden w-[78%] -rotate-3 sm:block lg:-left-10">
              <Browser src="/tanitim/panel.jpg" alt="xShield Pet mağaza paneli: günün satışı, açık siparişler, azalan stok" url="pet.xshield.com.tr/panel" />
            </div>
            <Phone
              src="/tanitim/vitrin.jpg"
              alt="Örnek petshopun telefondaki online mağazası"
              eager
              className="relative z-10 ml-auto w-[62%] rotate-2 sm:w-[52%] lg:w-[48%]"
            />
            <div className="absolute -bottom-3 left-2 z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-ink/8 sm:left-8">
              <span className="grid size-10 place-items-center rounded-full bg-sun-100 text-lg" aria-hidden>
                🛎️
              </span>
              <span className="text-sm leading-tight">
                <strong className="block">Yeni sipariş geldi</strong>
                <span className="text-ink-soft">Moda · 878,90 ₺ · kapıda nakit</span>
              </span>
            </div>
          </div>
        </div>
        <PeekingPets className="relative z-10 mx-auto mt-6 -mb-px w-64 sm:w-80" />
        <Wave className="h-10 text-white" />
      </section>

      {/* Üç iş, tek uygulama */}
      <section id="ozellikler" className="scroll-mt-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-center text-3xl sm:text-4xl">Dükkânda ne yapıyorsanız, aynısını burada yaparsınız</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                t: "Online mağazanız hazır",
                d: "Kayıt olunca pet.xshield.com.tr/dukkaniniz adresiniz açılır. Müşteri ürünü seçer, siparişi verir, siz hazırlarsınız.",
                bg: "bg-brand-50",
                fg: "bg-brand-500",
                Icon: DogIcon,
              },
              {
                t: "Kasa ve stok bir arada",
                d: "Barkodu okuttuğunuzda satış yazılır, stok düşer. Mamanın son kullanma tarihi yaklaşınca panel size söyler.",
                bg: "bg-sun-100",
                fg: "bg-[#c98a12]",
                Icon: CatIcon,
              },
              {
                t: "Siparişi kuryeniz götürür",
                d: "Mahalle mahalle teslimat ücreti belirlersiniz. Kurye adresi ve tahsil edeceği tutarı kendi telefonunda görür.",
                bg: "bg-mint-100",
                fg: "bg-mint",
                Icon: BirdIcon,
              },
            ].map(({ t, d, bg, fg, Icon }) => (
              <div key={t} className={`rounded-3xl ${bg} p-7`}>
                <span className={`grid size-12 place-items-center rounded-2xl ${fg} text-white`}>
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 text-2xl">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ekranlar */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl space-y-24 px-4 pb-20 sm:space-y-28">
          <Feature
            title="Kasada okuttuğunuz ürün internette de düşer"
            text="Mağazada satış yaparken ayrı bir program açmanıza gerek yok. Satılan her ürün stoktan anında düşer, internetteki mağazanız da hep doğru stoğu gösterir."
            points={["USB, Bluetooth barkod okuyucu ya da telefon kamerası", "Açık mamayı kiloyla satın", "Para üstünü kendisi hesaplar"]}
            tint="text-brand-500"
            media={<Browser src="/tanitim/kasa.jpg" alt="Barkodlu kasa ekranı: sepet, toplam ve para üstü" url="pet.xshield.com.tr/panel/kasa" />}
          />
          <Feature
            flip
            title="Neyin azaldığını, neyin bozulacağını bilin"
            text="Sabah paneli açtığınızda günün satışını, bekleyen siparişleri, azalan ürünleri ve son kullanma tarihi yaklaşan mamaları tek ekranda görürsünüz."
            points={["Biten ürün için kritik stok uyarısı", "Son kullanma tarihi 30 gün önceden", "Kasa ve online satış ayrı ayrı"]}
            tint="text-[#c98a12]"
            media={<Browser src="/tanitim/panel.jpg" alt="Panel özeti: satışlar, açık siparişler, azalan stok, son kullanma tarihleri" url="pet.xshield.com.tr/panel" />}
          />
          <Feature
            title="Müşteriniz telefondan rahatça alışveriş yapar"
            text="Mağazanız telefonda düzgün görünür. Müşteri hayvanına göre ürün bulur, sepete atar, adresini ve ödeme şeklini seçer. Size WhatsApp'tan tek dokunuşla ulaşabilir."
            points={["Kedi, köpek, kuş, balık: türe göre ürünler", "1 kg, 3 kg, 15 kg gibi seçenekler", "İsterseniz kendi alan adınızda: www.dukkaniniz.com"]}
            tint="text-sky"
            media={
              <div className="flex justify-center gap-5">
                <Phone src="/tanitim/vitrin.jpg" alt="Mağazanın telefondaki ana sayfası" className="w-[46%] max-w-64 -rotate-2" />
                <Phone src="/tanitim/vitrin-urunler.jpg" alt="Telefonda ürün listesi ve fiyatlar" className="mt-12 w-[46%] max-w-64 rotate-2" />
              </div>
            }
          />
          <Feature
            flip
            title="Teslimat kuryenin telefonundan yürür"
            text="Siparişi kuryenize atarsınız. Kurye adresi açar, yol tarifini alır, kapıda tahsil edeceği tutarı görür ve teslim edince tek dokunuşla işaretler."
            points={["Yol tarifi ve arama tek dokunuş", "Kapıda nakit ya da kart", "Müşteri siparişini takip sayfasından izler"]}
            tint="text-mint"
            media={
              <div className="flex justify-center">
                <Phone src="/tanitim/kurye.jpg" alt="Kurye ekranı: adres, ürünler, tahsil edilecek tutar" className="w-[56%] max-w-72" crop="aspect-[9/13]" />
              </div>
            }
          />
        </div>
      </section>

      {/* Hayvan türleri */}
      <section className="bg-cream">
        <Wave className="h-10 text-white" flip />
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h2 className="text-3xl sm:text-4xl">Hangi hayvanın ürününü satıyorsanız</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">Müşterileriniz mağazanızda önce hayvanını seçer, sonra ürüne geçer.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-5 sm:gap-8">
            {PETS.map(({ Icon, label, bg, fg }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <span className={`grid size-20 place-items-center rounded-full ${bg} ${fg}`}>
                  <Icon className="size-10" />
                </span>
                <span className="font-bold">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <Wave className="h-10 text-paper" />
      </section>

      {/* Fiyatlar */}
      <section id="fiyatlar" className="scroll-mt-16 bg-paper">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl">Yılda bir kez ödersiniz, satıştan pay almayız</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">30 gün ücretsiz deneyin. Beğenmezseniz hiçbir şey ödemezsiniz.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="card flex flex-col p-8">
              <h3 className="text-2xl">Esnaf</h3>
              <p className="mt-1 text-ink-soft">Tek başına ya da bir çırakla çalışan dükkân</p>
              <p className="mt-6 font-display">
                <span className="text-5xl font-semibold">600 ₺</span>
                <span className="text-lg text-ink-soft"> / ay</span>
              </p>
              <p className="text-sm text-ink/55">Yıllık 7.200 ₺, yılda bir kez ödenir. KDV hariç.</p>
              <ul className="mt-6 flex-1 space-y-3">
                {["Online mağaza (pet.xshield.com.tr/…)", "Barkodlu kasa, stok ve son kullanma takibi", "Teslimat bölgeleri ve gel-al", "1 kullanıcı"].map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check className="text-mint" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="/kayit" className="btn-dark mt-8 py-3 text-base">
                30 gün ücretsiz dene
              </Link>
            </div>
            <div className="relative flex flex-col rounded-3xl bg-ink p-8 text-white">
              <span className="absolute -top-3.5 right-6 rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">Kuryesi olan dükkânlara</span>
              <h3 className="text-2xl">Profesyonel</h3>
              <p className="mt-1 text-white/70">Personeli ve kuryesiyle çalışan dükkân</p>
              <p className="mt-6 font-display">
                <span className="text-5xl font-semibold">1.200 ₺</span>
                <span className="text-lg text-white/70"> / ay</span>
              </p>
              <p className="text-sm text-white/55">Yıllık 14.400 ₺, yılda bir kez ödenir. KDV hariç.</p>
              <ul className="mt-6 flex-1 space-y-3">
                {["Esnaf paketindeki her şey", "Kendi alan adınız (www.dukkaniniz.com)", "Personel ve kurye hesapları", "Öncelikli destek"].map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check className="text-sun" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="/kayit" className="btn-primary mt-8 py-3 text-base">
                30 gün ücretsiz dene
              </Link>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-ink/8">
              <p className="font-bold">Ürün girişini biz yapalım</p>
              <p className="mt-1 text-sm text-ink-soft">Vaktiniz yoksa ürünlerinizi barkodla biz girer, fotoğraflarını çekeriz. Ürün sayısına göre fiyat veriyoruz.</p>
            </div>
            <div className="rounded-2xl bg-sun-100 p-5">
              <p className="font-bold">İlk mağazalarımıza özel</p>
              <p className="mt-1 text-sm text-ink-soft">İlk yıl %50 indirim, fiyatınız 2 yıl boyunca sabit kalır.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sorular */}
      <section id="sorular" className="scroll-mt-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
          <h2 className="text-center text-3xl sm:text-4xl">Sık sorulan sorular</h2>
          <div className="mt-10 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-2xl bg-paper px-5 py-4 ring-1 ring-ink/6 open:bg-cream/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-brand-500 ring-1 ring-ink/8 transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-ink-soft">
            Başka bir sorunuz mu var?{" "}
            <a href={`mailto:${salesEmail}`} className="font-bold text-brand-600 underline underline-offset-4">
              {salesEmail}
            </a>
          </p>
        </div>
      </section>

      {/* Kapanış */}
      <section className="bg-white px-4 pb-16">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-brand-500 px-6 pt-14 text-center text-white sm:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl leading-tight sm:text-5xl">Dükkânınızı bugün internete taşıyın.</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-white/85">Kayıt olun, ilk ürününüzü okutun, mağaza linkinizi müşterilerinize gönderin.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/kayit" className="btn bg-white px-7 py-3.5 text-base text-brand-600 shadow-[0_3px_0_0_var(--color-brand-700)] hover:bg-brand-50">
              Mağazamı aç
            </Link>
            {salesWhatsapp ? (
              <a
                href={whatsappLink(salesWhatsapp, "Merhaba, xShield Pet hakkında bilgi almak istiyorum.")}
                target="_blank"
                rel="noopener"
                className="btn px-7 py-3.5 text-base text-white ring-2 ring-white/60 hover:bg-white/10"
              >
                WhatsApp’tan sorun
              </a>
            ) : (
              <a href={`mailto:${salesEmail}?subject=${encodeURIComponent("xShield Pet hakkında")}`} className="btn px-7 py-3.5 text-base text-white ring-2 ring-white/60 hover:bg-white/10">
                Bize yazın
              </a>
            )}
          </div>
          <PeekingPets className="mx-auto mt-10 -mb-px w-64 sm:w-80" />
        </div>
      </section>

      <footer className="bg-ink text-white/75">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm">
          <p>
            © {new Date().getFullYear()} xShield ·{" "}
            <a href="https://xshield.com.tr" className="hover:text-white hover:underline">
              xshield.com.tr
            </a>{" "}
            ·{" "}
            <a href={`mailto:${salesEmail}`} className="hover:text-white hover:underline">
              {salesEmail}
            </a>
          </p>
          <p className="flex gap-5">
            <Link href="/giris" className="hover:text-white hover:underline">
              Mağaza girişi
            </Link>
            <Link href="/kayit" className="hover:text-white hover:underline">
              Mağaza aç
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
