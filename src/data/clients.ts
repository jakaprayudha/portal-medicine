/* Rumah sakit pengguna Medicine. Tampilkan hanya yang sudah memberi izin.
   Logo: simpan di public/klien/<slug>.png (atau .svg/.webp/.jpg), otomatis tampil.
   Contoh: public/klien/rsu-mitra-sejati.png */
export const CLIENTS: string[] = [
  'RSU Mitra Sejati',
  'RSU Mitra Guray Petumbukan',
  'RSUD Aek Kanopan',
  'RSUD Batu Bara',
  'RSU Kasih Permata Darah',
  'RSU Sapta Medika',
  'RSU Setio Husodo',
  'RSU Sawit Indah',
];

export const clientSlug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
