/* Generator gambar preview share link (Open Graph) 1200x630, dibuat saat build. */
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { ICONS } from '../data/modules';

const font = (w: number) => fs.readFileSync(path.resolve(`node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${w}-normal.woff`));
const FONTS = [600, 700, 800].map(w => ({ name: 'Jakarta', data: font(w), weight: w as 600 | 700 | 800, style: 'normal' as const }));
const CHECK = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" fill="#17b3ac"/><path d="M6 10.5l2.6 2.5L14 7.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>').toString('base64');
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.resolve('public/logo.png')).toString('base64');

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | false | undefined)[]): Node =>
  ({ type, props: { style: { display: 'flex', ...style }, children: children.filter(Boolean) } });
const img = (src: string, style: Record<string, unknown>): Node => ({ type: 'img', props: { src, style } });
const iconSrc = (name: string, color: string) =>
  'data:image/svg+xml;base64,' + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] ?? ICONS.grid}</svg>`).toString('base64');

export type OgSpec = {
  eyebrow: string;
  title: string;
  sub: string;
  icon?: string;
  tint?: [string, string];
  stats?: [string, string][];
  chips?: string[];
};

const INK = '#10292a', MUTE = '#5a6f6e', TEAL = '#17b3ac', TEAL_D = '#0a7f79', LIME = '#d2dc02';

// Cache hasil render agar build berikutnya cepat; kunci = isi spec + kode generator + logo.
const CACHE = path.resolve('node_modules/.cache/og');
const VERSION = crypto.createHash('sha1')
  .update(fs.readFileSync(path.resolve('src/lib/og.ts')))
  .update(fs.readFileSync(path.resolve('public/logo.png'))).digest('hex').slice(0, 12);

export async function renderOg(s: OgSpec): Promise<Buffer> {
  const key = crypto.createHash('sha1').update(VERSION + JSON.stringify(s)).digest('hex');
  const file = path.join(CACHE, key + '.png');
  if (fs.existsSync(file)) return fs.readFileSync(file);
  const png = await draw(s);
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(file, png);
  return png;
}

async function draw(s: OgSpec): Promise<Buffer> {
  const [bg, fg] = s.tint ?? ['#d9f4f2', TEAL_D];
  const right = s.stats
    ? h('div', { flexDirection: 'column', gap: 12, width: 330 },
        ...s.stats.map(([v, l], i) => h('div', { flexDirection: 'column', padding: '16px 24px', borderRadius: 26, background: '#ffffff', border: '1px solid #e2eceb', boxShadow: '0 20px 40px -24px rgba(14,80,76,.35)' },
          h('div', { fontSize: 44, fontWeight: 800, color: i === 0 ? TEAL_D : INK, letterSpacing: -2, lineHeight: 1 }, v),
          h('div', { fontSize: 21, fontWeight: 600, color: MUTE, marginTop: 4 }, l))))
    : s.icon
      ? h('div', { width: 290, height: 290, borderRadius: 72, background: bg, alignItems: 'center', justifyContent: 'center', boxShadow: '0 30px 60px -30px rgba(14,80,76,.45)', border: '6px solid #ffffff' },
          img(iconSrc(s.icon, fg), { width: 150, height: 150 }))
      : false;

  const tree = h('div', {
      width: 1200, height: 630, overflow: 'hidden', fontFamily: 'Jakarta', color: INK, padding: '56px 64px', flexDirection: 'column',
      backgroundColor: '#f5fbfa',
      backgroundImage: 'radial-gradient(circle at 8% 0%, #c9f1ee 0%, rgba(201,241,238,0) 45%), radial-gradient(circle at 100% 10%, #eef4b8 0%, rgba(238,244,184,0) 40%), radial-gradient(circle at 90% 100%, #ffe6d8 0%, rgba(255,230,216,0) 40%)',
    },
    h('div', { width: 1072, alignItems: 'center', gap: 16 },
      img(LOGO, { height: 52, width: 243 }),
      h('div', { fontSize: 17, fontWeight: 700, letterSpacing: 2, color: TEAL_D, background: '#f1f5c4', borderRadius: 999, padding: '5px 14px', marginTop: 6 }, 'ENTERPRISE')),
    h('div', { width: 1072, height: 402, alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
      h('div', { width: s.stats ? 690 : s.icon ? 720 : 1072, flexDirection: 'column' },
        h('div', { alignSelf: 'flex-start', fontSize: 22, fontWeight: 700, color: fg, background: bg, borderRadius: 999, padding: '8px 20px', marginBottom: 22 }, s.eyebrow),
        h('div', { fontSize: s.title.length > 34 ? 58 : 68, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.08, color: INK }, s.title),
        h('div', { width: 120, height: 8, borderRadius: 8, background: LIME, marginTop: 22 }),
        h('div', { fontSize: 27, fontWeight: 600, color: MUTE, lineHeight: 1.4, marginTop: 22, lineClamp: 2, display: 'block' }, s.sub)),
      right),
    h('div', { width: 1072, height: 52, alignItems: 'center', justifyContent: 'space-between' },
      h('div', { gap: 10 }, ...(s.chips ?? ['BPJS lengkap', 'SATUSEHAT 19/19', 'PACS Philips Vue', 'LIS BYOSIS']).map(c =>
        h('div', { alignItems: 'center', gap: 8, fontSize: 19, fontWeight: 700, color: TEAL_D, background: '#ffffff', border: '1.5px solid #c9f1ee', borderRadius: 999, padding: '8px 16px' }, img(CHECK, { width: 20, height: 20 }), c))),
      h('div', { fontSize: 20, fontWeight: 700, color: '#ffffff', backgroundImage: `linear-gradient(135deg, ${TEAL}, #0f958f)`, borderRadius: 999, padding: '12px 24px' }, 'Demo gratis')),
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
