"use client";

import { useEffect, useRef, useState } from "react";
import type { BarcodeFormat } from "barcode-detector/ponyfill";

type Detector = { detect: (src: ImageBitmapSource) => Promise<{ rawValue: string }[]> };
type DetectorCtor = {
  new (opts?: { formats?: string[] }): Detector;
  getSupportedFormats?: () => Promise<string[]>;
};
declare global {
  interface Window {
    BarcodeDetector?: DetectorCtor;
  }
}

const FORMATS: BarcodeFormat[] = ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39", "qr_code"];

/**
 * Barkod çözücüyü hazırlar. Android Chrome'da tarayıcının yerleşik BarcodeDetector'ı
 * kullanılır. iPhone (Safari ve iPhone'daki Chrome), Firefox ve masaüstü tarayıcıların
 * çoğunda yerleşik çözücü yoktur; orada aynı arayüzü sunan ZXing (WebAssembly) devreye
 * girer. ZXing yalnızca gerektiğinde yüklenir ve kendi sunucumuzdan (/zxing/) verilir.
 */
async function createDetector(): Promise<Detector> {
  const Native = window.BarcodeDetector;
  if (Native) {
    try {
      const supported = (await Native.getSupportedFormats?.()) ?? [];
      if (supported.includes("ean_13")) return new Native({ formats: FORMATS.filter((f) => supported.includes(f)) });
    } catch {
      // yerleşik çözücü sorunlu: ZXing'e düş
    }
  }
  const { BarcodeDetector, prepareZXingModule } = await import("barcode-detector/ponyfill");
  // WebAssembly dosyası burada indirilir; hata olursa çağıran taraf kullanıcıya söyler.
  await prepareZXingModule({
    overrides: {
      locateFile: (path: string, prefix: string) => (path.endsWith(".wasm") ? `/zxing/${path}` : prefix + path),
    },
    fireImmediately: true,
  });
  return new BarcodeDetector({ formats: FORMATS });
}

/**
 * Telefon kamerasıyla barkod okur. USB/Bluetooth barkod okuyucular klavye gibi
 * çalıştığından onlar için bu bileşen gerekmez (barkod kutusuna doğrudan yazar).
 */
export function BarcodeScanner({ onDetected, onClose }: { onDetected: (code: string) => void; onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("Kamera açılıyor…");
  // Üst bileşen her render'da yeni fonksiyon verse de kamera yeniden başlamasın.
  const cb = useRef(onDetected);
  useEffect(() => {
    cb.current = onDetected;
  }, [onDetected]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let stopped = false;
    let lastCode = "";
    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError(
          window.isSecureContext
            ? "Bu tarayıcı kameraya erişime izin vermiyor. Barkodu elle yazabilir veya barkod okuyucu kullanabilirsiniz."
            : "Kamera yalnızca güvenli (https) bağlantıda açılabilir.",
        );
        return;
      }
      // Kamera ve çözücü aynı anda hazırlansın.
      const detectorP = createDetector();
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
      } catch (e) {
        const name = (e as DOMException)?.name;
        setError(
          name === "NotAllowedError"
            ? "Kamera izni verilmedi. Tarayıcı ayarlarından bu site için kameraya izin verip tekrar deneyin."
            : name === "NotFoundError"
              ? "Bu cihazda kamera bulunamadı."
              : "Kameraya erişilemedi. Başka bir uygulama kamerayı kullanıyor olabilir.",
        );
        return;
      }
      if (stopped || !video.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      video.current.srcObject = stream;
      await video.current.play().catch(() => {});

      let detector: Detector;
      try {
        setStatus("Barkod okuyucu hazırlanıyor…");
        detector = await detectorP;
      } catch {
        setError("Barkod okuyucu yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.");
        return;
      }
      setStatus("Barkodu çerçevenin içine getirin");

      const tick = async () => {
        if (stopped || !video.current) return;
        // Görüntü henüz gelmediyse bekle (iPhone'da ilk karelerde boyut 0 olabilir).
        if (video.current.readyState >= 2 && video.current.videoWidth > 0) {
          try {
            const found = await detector.detect(video.current);
            const code = found[0]?.rawValue;
            if (code && code !== lastCode) {
              lastCode = code;
              navigator.vibrate?.(60);
              cb.current(code);
              setTimeout(() => (lastCode = ""), 1500);
            }
          } catch {
            // kare okunamadı, devam
          }
        }
        setTimeout(tick, 200);
      };
      tick();
    })();
    return () => {
      stopped = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4" role="dialog" aria-label="Barkod okut">
      <div className="flex items-center justify-between text-white">
        <p className="font-semibold">{error ? "Barkod okutulamıyor" : status}</p>
        <button onClick={onClose} className="btn-ghost btn-sm">
          Kapat
        </button>
      </div>
      <div className="relative mx-auto mt-4 w-full max-w-lg flex-1 overflow-hidden rounded-2xl">
        {error ? (
          <p className="grid h-full place-items-center p-6 text-center text-sm text-white">{error}</p>
        ) : (
          <>
            <video ref={video} playsInline muted autoPlay className="size-full object-cover" />
            <div className="pointer-events-none absolute inset-x-8 top-1/2 h-28 -translate-y-1/2 rounded-xl border-2 border-brand-400 shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" />
          </>
        )}
      </div>
    </div>
  );
}
