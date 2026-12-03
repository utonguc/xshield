ALTER TABLE "catalog_items" ADD COLUMN "description" text;--> statement-breakpoint
ALTER TABLE "catalog_items" ADD COLUMN "image_path" text;--> statement-breakpoint
-- Havuz kurulmadan önce kaydedilmiş barkodlu ürünleri havuza aktar (yalnızca boş alanları doldurur).
INSERT INTO "catalog_items" ("barcode", "name", "brand", "variant_name", "pet_type", "category_name", "unit", "description", "updated_at")
SELECT DISTINCT ON (v."barcode") v."barcode", p."name", p."brand", NULLIF(v."name", ''), p."pet_type", c."name", v."unit", p."description", now()
FROM "variants" v
JOIN "products" p ON p."id" = v."product_id"
LEFT JOIN "categories" c ON c."id" = p."category_id"
WHERE v."barcode" IS NOT NULL AND v."barcode" <> ''
ORDER BY v."barcode", (p."description" IS NOT NULL) DESC, p."updated_at" ASC
ON CONFLICT ("barcode") DO UPDATE SET
  "brand" = COALESCE("catalog_items"."brand", EXCLUDED."brand"),
  "variant_name" = COALESCE("catalog_items"."variant_name", EXCLUDED."variant_name"),
  "pet_type" = COALESCE("catalog_items"."pet_type", EXCLUDED."pet_type"),
  "category_name" = COALESCE("catalog_items"."category_name", EXCLUDED."category_name"),
  "unit" = COALESCE("catalog_items"."unit", EXCLUDED."unit"),
  "description" = COALESCE("catalog_items"."description", EXCLUDED."description");
