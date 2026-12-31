/* Uçuş yerinin arazi verisi. Tek dosyalık sürümde sayfanın içindedir; site sürümünde yalnız açılan uçuşun yeri indirilir. */
/* global VERI_KOKU -- build.mjs yazar: site sürümünde veri klasörünün adresi, tek dosyada null */
const inen = new Map();
const cek = async (yol) => { const y = await fetch(yol); if (!y.ok) throw new Error(`${yol}: ${y.status}`); return y.text(); };
/** tur: 'arazi' ya da 'uzak'. JSON metnini verir; tek dosyada bulunmayan veri için null. İnmezse bir kez daha dener, sonra 'araziyok' olayı yollar. */
export function araziMetni(tur, ad) {
  if (VERI_KOKU === null) return Promise.resolve(document.getElementById(`${tur}-${ad}`)?.textContent ?? null);
  const yol = `${VERI_KOKU}/${tur}/${ad}.json`; let p = inen.get(yol); if (p) return p;
  p = cek(yol).catch(() => new Promise((r) => setTimeout(r, 800)).then(() => cek(yol))); inen.set(yol, p);
  p.catch(() => { inen.delete(yol); dispatchEvent(new Event('araziyok')); }); return p;
}
