import "server-only";
import { and, desc, eq, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { catalogItems, categories, products, variants } from "@/db/schema";

export type CatalogSuggestion = {
  name: string;
  brand: string | null;
  variantName: string | null;
  petType: string | null;
  categoryName: string | null;
  unit: string | null;
  description: string | null;
  /** Kopyalanacak görselin göreli yolu (havuzun kendi kopyası ya da başka mağazanın görseli) */
  imagePath: string | null;
  /**
   * Diğer mağazaların bu barkod için satış fiyatlarının ortancası. Tek mağaza varsa onun
   * fiyatıdır; satış fiyatları zaten vitrinlerde herkese açık olduğu için sakınca yok.
   */
  suggestedPrice: number | null;
  /** Bu ürünü satan diğer mağaza sayısı */
  storeCount: number;
};

/**
 * Ortak ürün havuzu: bir barkod için ürünü tanımlayan her şey (stok ve mağazaya özel
 * ayarlar hariç). Önce havuz kaydı, eksik alanlar başka mağazaların aynı barkodlu
 * ürünlerinden tamamlanır. Çağıran mağazanın kendi kayıtları hesaba katılmaz.
 */
export async function resolveCatalog(barcode: string, excludeTenantId: string): Promise<CatalogSuggestion | null> {
  const code = barcode.trim();
  if (!code || code.length > 40) return null;

  const [[item], donors, [agg]] = await Promise.all([
    db.select().from(catalogItems).where(eq(catalogItems.barcode, code)).limit(1),
    db
      .select({
        name: products.name,
        brand: products.brand,
        description: products.description,
        imagePath: products.imagePath,
        petType: products.petType,
        categoryName: categories.name,
        variantName: variants.name,
        unit: variants.unit,
      })
      .from(variants)
      .innerJoin(products, eq(products.id, variants.productId))
      .leftJoin(categories, eq(categories.id, products.categoryId))
      .where(and(eq(variants.barcode, code), ne(variants.tenantId, excludeTenantId)))
      // Görseli ve açıklaması olan, en son güncellenen kayıt önce
      .orderBy(sql`(${products.imagePath} is not null) desc`, sql`(${products.description} is not null) desc`, desc(products.updatedAt))
      .limit(5),
    db
      .select({
        median: sql<string | null>`percentile_cont(0.5) within group (order by ${variants.price})`,
        stores: sql<number>`count(distinct ${variants.tenantId})::int`,
      })
      .from(variants)
      .where(and(eq(variants.barcode, code), ne(variants.tenantId, excludeTenantId), eq(variants.isActive, true))),
  ]);

  if (!item && donors.length === 0) return null;
  const first = <K extends keyof (typeof donors)[number]>(k: K) => donors.find((d) => d[k] != null && d[k] !== "")?.[k] ?? null;
  return {
    name: item?.name ?? donors[0].name,
    brand: item?.brand ?? first("brand"),
    variantName: item?.variantName ?? first("variantName"),
    petType: item?.petType ?? first("petType"),
    categoryName: item?.categoryName ?? first("categoryName"),
    unit: item?.unit ?? first("unit"),
    description: item?.description ?? first("description"),
    imagePath: item?.imagePath ?? first("imagePath"),
    suggestedPrice: agg?.median != null ? Math.round(Number(agg.median) * 100) / 100 : null,
    storeCount: agg?.stores ?? 0,
  };
}
