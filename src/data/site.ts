/* Konfigurasi situs: ubah di sini. */
export const SITE = {
  name: 'Medicine Enterprise',
  short: 'Medicine',
  /** Nomor WhatsApp admin (format 08… atau 628…). Dipakai tombol Chat Admin, tombol melayang & formulir. */
  whatsapp: '082166524717',
  /** Identitas pengendali data untuk Kebijakan Privasi. Isi bila sudah ada. */
  company: '',
  email: 'halo@sehatdigital.id',
  address: '',
  waGreeting: 'Halo Admin Medicine Enterprise, saya ingin tahu lebih lanjut tentang SIMRS Medicine.',
  locale: 'id_ID',
};

/** Nomor WA ke format internasional tanpa tanda, atau '' bila belum valid. */
export function waNumber(n = SITE.whatsapp): string {
  let d = String(n).replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  return d.length >= 10 ? d : '';
}
export const waLink = (text: string) => {
  const n = waNumber();
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : '';
};
