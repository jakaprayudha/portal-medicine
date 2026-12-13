import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg, type OgSpec } from '../../lib/og';
import { MODS, CATS, CAT_TINT } from '../../data/modules';

const PAGES: Record<string, OgSpec> = {
  home: { eyebrow: 'SIMRS untuk rumah sakit & klinik', title: 'Rumah sakit berjalan lebih cepat dalam satu sistem',
    sub: 'RME, bridging BPJS, SATUSEHAT, PACS, LIS, casemix, farmasi hingga akuntansi saling terhubung.',
    stats: [['40+', 'rumah sakit & klinik'], ['2.177', 'pengguna aktif'], [String(MODS.length), 'modul terintegrasi']] },
  modul: { eyebrow: 'Daftar modul', title: `${MODS.length} modul SIMRS dalam satu platform`,
    sub: 'Pelayanan klinis, penunjang, front office, keuangan & klaim, serta manajemen rumah sakit.', icon: 'grid', chips: CATS.slice(0, 4) },
  'wrapped-2026': { eyebrow: 'Medicine Wrapped 2026', title: 'Satu tahun Medicine dalam angka',
    sub: '1,39 juta panggilan API BPJS dan 11,9 juta catatan SATUSEHAT terkirim sepanjang 2026.',
    stats: [['40+', 'rumah sakit & klinik'], ['686.096', 'pasien terdaftar'], ['99,9%', 'uptime server']] },
  tentang: { eyebrow: 'Tentang kami', title: 'SIMRS agar tenaga kesehatan fokus pada pasien',
    sub: 'Dikembangkan bersama rumah sakit pengguna, dari loket pendaftaran sampai ruang casemix.', icon: 'users' },
  kontak: { eyebrow: 'Kontak', title: 'Ada yang bisa kami bantu?',
    sub: 'Tanya modul, harga, atau implementasi. Tim kami membalas lewat WhatsApp.', icon: 'megaphone' },
  'kebijakan-privasi': { eyebrow: 'Kebijakan privasi', title: 'Data Anda kami lindungi',
    sub: 'Cara kami mengumpulkan dan melindungi data pribadi sesuai UU Pelindungan Data Pribadi.', icon: 'shield', chips: ['UU PDP No. 27/2022', 'Tanpa cookie pelacak'] },
};
for (const m of MODS) PAGES[`modul-${m.s}`] = { eyebrow: m.c, title: m.n, sub: m.t, icon: m.i, tint: CAT_TINT[m.c], chips: m.g.length ? m.g.slice(0, 4) : undefined };

export const getStaticPaths: GetStaticPaths = () => Object.entries(PAGES).map(([slug, spec]) => ({ params: { slug }, props: { spec } }));

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOg(props.spec as OgSpec)), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
