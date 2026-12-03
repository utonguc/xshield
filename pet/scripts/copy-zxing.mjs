// Barkod okuyucunun (ZXing) WebAssembly dosyasını public/zxing/ altına kopyalar.
// iPhone/Firefox gibi yerleşik BarcodeDetector'ı olmayan tarayıcılar bunu kullanır;
// dosya CDN yerine kendi sunucumuzdan verilir. Derleme ve geliştirme öncesi çalışır.
import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "node_modules/zxing-wasm/dist/reader/zxing_reader.wasm");
const dir = path.join(root, "public/zxing");
mkdirSync(dir, { recursive: true });
copyFileSync(src, path.join(dir, "zxing_reader.wasm"));
console.log("[zxing] public/zxing/zxing_reader.wasm hazır");
