/* Angka "Medicine Wrapped 2026": sumber data dari tim Medicine. Ubah di sini. */
export type Stat = { n: number; dec?: number; pre?: string; suf?: string; l: string; s?: string; i: string };

export const YEAR = 2026;

export const HERO: Stat[] = [
  { n: 40, suf: '+', l: 'rumah sakit dan klinik', s: `memakai Medicine di ${YEAR}`, i: 'grid' },
  { n: 2177, l: 'pengguna aktif', s: 'tenaga medis dan staf', i: 'users' },
  { n: 686096, l: 'pasien terdaftar', s: 'rekam medis tersimpan aman', i: 'doc' },
];

export const YEARLY: Stat[] = [
  { n: 73483, l: `Pasien baru ${YEAR}`, i: 'user' },
  { n: 355883, l: `Kunjungan pasien ${YEAR}`, i: 'cal' },
  { n: 661428, l: 'Resep farmasi', i: 'pill' },
  { n: 414206, l: 'Tagihan billing', i: 'wallet' },
];

export const INTEG: Stat[] = [
  { n: 1389498, l: 'BPJS Kesehatan', s: 'panggilan API: VClaim, Aplicares, Antrean Online, i-Care', i: 'shield' },
  { n: 257286, l: 'Mobile JKN / Antrean Online', s: 'antrean online diproses', i: 'screen' },
  { n: 11955303, l: 'SATUSEHAT', s: 'catatan terkirim, 19 dari 19 resource aktif', i: 'heart' },
  { n: 38420, l: 'Aplicares', s: 'pembaruan ketersediaan kamar', i: 'bed' },
];

export const TOP: { l: string; v: string; u: string; i: string }[] = [
  { l: 'Farmasi', v: '661.428', u: 'resep', i: 'pill' },
  { l: 'Bridging BPJS', v: '1.389.498', u: 'panggilan API', i: 'shield' },
  { l: 'Admisi', v: '355.883', u: 'pendaftaran kunjungan', i: 'user' },
  { l: 'Billing', v: '414.206', u: 'tagihan', i: 'wallet' },
  { l: 'Rawat jalan', v: '≈258.000', u: 'kunjungan poli', i: 'steth' },
  { l: 'Rawat inap', v: '56.649', u: 'pasien dirawat', i: 'bed' },
  { l: 'SATUSEHAT', v: '11,95 juta', u: 'catatan pengiriman', i: 'heart' },
];

export const OPS: Stat[] = [
  { n: 2635, l: 'Update dan fitur baru', i: 'sparkle' },
  { n: 1032, l: 'Bug diperbaiki', i: 'check' },
  { n: 1200, pre: '≈', suf: ' jam', l: 'Jam maintenance', s: 'termasuk malam dan akhir pekan', i: 'tool' },
  { n: 48, suf: ' server', l: 'Infrastruktur dijaga', s: 'uptime 99,9%', i: 'box' },
];

export const JOBS = ['Antrean bundle klaim', 'Sinkron SATUSEHAT', 'Update kamar Aplicares', 'Log bridging puluhan juta baris'];

export const NEW_FEATURES = ['Casemix bundle', 'Resource baru SATUSEHAT', 'Bridging LIS', 'Bridging RIS', 'Dukungan iDRG', 'Peningkatan security'];

export const ROADMAP: { t: string; i: string; x: string[] }[] = [
  { t: 'Roadmap Medicine', i: 'chart', x: ['iDRG penuh', 'Modul laporan manajemen', 'Integrasi E-Klaim', 'Aplikasi mobile pasien'] },
  { t: 'AI untuk layanan kesehatan', i: 'sparkle', x: ['Ringkasan rekam medis otomatis', 'Bantuan koding diagnosis', 'Prediksi pasien tidak hadir'] },
  { t: 'Integrasi lebih luas', i: 'grid', x: ['LIS dan PACS vendor lainnya', 'E-klaim asuransi swasta', 'SATUSEHAT lanjutan'] },
  { t: 'Lebih aman dan andal', i: 'shield', x: ['Audit log menyeluruh', 'Two-factor authentication (2FA)'] },
];

export const fmt = (s: Stat) => `${s.pre ?? ''}${s.n.toLocaleString('id-ID', { minimumFractionDigits: s.dec ?? 0, maximumFractionDigits: s.dec ?? 0 })}${s.suf ?? ''}`;
