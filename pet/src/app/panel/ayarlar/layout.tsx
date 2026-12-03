import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <PageHeader title="Ayarlar" />
      <nav className="mb-6 flex gap-4 overflow-x-auto border-b border-ink/10 text-sm font-medium whitespace-nowrap">
        <Link href="/panel/ayarlar" className="-mb-px border-b-2 border-transparent pb-2 text-ink/65 hover:text-ink">
          Mağaza ve ödeme
        </Link>
        <Link href="/panel/ayarlar/yasal" className="-mb-px border-b-2 border-transparent pb-2 text-ink/65 hover:text-ink">
          Yasal metinler
        </Link>
        <Link href="/panel/ayarlar/alan-adi" className="-mb-px border-b-2 border-transparent pb-2 text-ink/65 hover:text-ink">
          Alan adı
        </Link>
        <Link href="/panel/ayarlar/seo" className="-mb-px border-b-2 border-transparent pb-2 text-ink/65 hover:text-ink">
          SEO ve Analitik
        </Link>
      </nav>
      {children}
    </div>
  );
}
