#!/usr/bin/env node
/**
 * Estiliza uma captura de tela do app para usar num artigo: celular com moldura (tela inteira) ou cartão
 * recortado, sombra suave, fundo transparente (assenta no pergaminho da página) e destaques numerados em
 * ocre sobre os botões que o texto cita. A captura bruta fica em capturas/ (fora do git).
 *
 * Uso:  npm run tela -- <slug> <nome> [--captura=<arquivo>] [--destaque=x,y,w,h]... [--numerar]
 *                       [--recorte=y0,y1] [--viewport=390] [--forcar]
 *   <slug>     slug do artigo; <nome> identifica a tela (ex.: controles, painel)
 *   --captura  captura bruta (padrão: capturas/<slug>-<nome>.png)
 *   --destaque caixa em px CSS da viewport (a mesma que getBoundingClientRect devolve); repita para vários.
 *              Um quinto valor opcional escolhe o canto do número: te, td (padrão), be, bd (t=topo, b=base,
 *              e=esquerda, d=direita) — use outro canto quando o número cobrir texto da tela
 *   --numerar  numera os destaques 1, 2, 3… (o texto e a legenda citam os números)
 *   --recorte  corta a captura entre y0 e y1 (px CSS) e usa o cartão em vez do celular — é como se esconde
 *              a letra de um hino (nunca mostre a letra inteira)
 *   --viewport largura da viewport da captura em px CSS (padrão 390)
 * Saída: src/assets/telas/<slug>-<nome>.png → no texto: ![alt](../../assets/telas/<slug>-<nome>.png) e, na linha abaixo, a legenda em itálico
 *   (*`1` Item.  \n`2` Item.*: um item por linha, dois espaços no fim para quebrar a linha)
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const pos = argv.filter((a) => !a.startsWith('--'));
const flag = (k) => argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const [slug, nome] = pos;
if (!slug || !nome || !/^[a-z0-9-]+$/.test(slug) || !/^[a-z0-9-]+$/.test(nome)) {
  console.error('Uso: npm run tela -- <slug> <nome> [--captura=<arquivo>] [--destaque=x,y,w,h]... [--numerar] [--recorte=y0,y1] [--viewport=390] [--forcar]');
  process.exit(2);
}
const captura = resolve(ROOT, flag('captura') ?? join('capturas', `${slug}-${nome}.png`));
if (!existsSync(captura)) { console.error(`Captura não encontrada: ${captura}`); process.exit(2); }
const out = join(ROOT, 'src/assets/telas', `${slug}-${nome}.png`);
if (existsSync(out) && !argv.includes('--forcar')) { console.error(`Já existe ${out}. Use --forcar para refazer.`); process.exit(1); }

const viewport = Number(flag('viewport') ?? 390);
const numerar = argv.includes('--numerar');
const recorte = flag('recorte')?.split(',').map(Number);
const destaques = argv.filter((a) => a.startsWith('--destaque=')).map((a) => {
  const v = a.slice(11).split(',');
  return { box: v.slice(0, 4).map(Number), canto: v[4] ?? 'td' };
});
if (destaques.some((d) => d.box.length !== 4 || d.box.some(Number.isNaN) || !['te', 'td', 'be', 'bd'].includes(d.canto))) { console.error('--destaque precisa de x,y,w,h numéricos e, opcional, canto te|td|be|bd'); process.exit(2); }
if (recorte && (recorte.length !== 2 || recorte.some(Number.isNaN) || recorte[1] <= recorte[0])) { console.error('--recorte precisa de y0,y1 (y1 > y0)'); process.exit(2); }

const TEAL = '#1E4A4E', OCHRE = '#C89B3C';
// Anel mais escuro que o número: o ocre claro sobre a tela branca dá só ~2,4:1 (mínimo 3:1 em gráficos).
const RING = '#A67C1F';
const meta = await sharp(readFileSync(captura)).metadata();
const px = meta.width / viewport; // px da captura por px CSS
const y0 = recorte ? Math.round(recorte[0] * px) : 0;
const y1 = recorte ? Math.min(meta.height, Math.round(recorte[1] * px)) : meta.height;
const shot = await sharp(readFileSync(captura)).extract({ left: 0, top: y0, width: meta.width, height: y1 - y0 }).png().toBuffer();

// Medidas em "unidades de exibição": a tela ocupa SW unidades; k = unidades por px CSS.
const SW = recorte ? 440 : 340; // maiores = rótulos do app legíveis depois que a coluna do artigo encolhe a imagem
const k = SW / viewport;
const SH = Math.round(((y1 - y0) / px) * k);
const PAD = recorte ? 36 : 40, B = recorte ? 0 : 10; // margem para a sombra não ser cortada
const W = SW + 2 * B + 2 * PAD, H = SH + 2 * B + 2 * PAD;
const dataUri = (buf) => `data:image/png;base64,${buf.toString('base64')}`;
const h = (type, style, children, extra = {}) => ({ type, props: { ...extra, style: { display: 'flex', ...style }, children } });
const oy = recorte ? recorte[0] : 0;
const marcas = destaques.flatMap(({ box: [x, y, w, hh], canto }, i) => {
  const L = x * k - 4, T = (y - oy) * k - 4, Wd = w * k + 8, Ht = hh * k + 8;
  const caixa = h('div', { position: 'absolute', left: L, top: T, width: Wd, height: Ht, borderRadius: 12, border: `4px solid ${RING}`, boxSizing: 'border-box' });
  if (!numerar) return [caixa];
  const badge = h('div', { position: 'absolute', left: canto[1] === 'd' ? L + Wd - 16 : L - 10, top: canto[0] === 't' ? T - 12 : T + Ht - 14, width: 26, height: 26, borderRadius: 13, background: OCHRE, color: '#1a1306', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, boxShadow: '0 2px 6px rgba(17,24,39,0.3)' }, String(i + 1));
  return [caixa, badge];
});
const tela = h('div', { position: 'relative', width: SW, height: SH, overflow: 'hidden', borderRadius: recorte ? 22 : 34 }, [
  h('img', { width: SW, height: SH }, undefined, { src: dataUri(shot), width: SW, height: SH }),
  ...marcas,
]);
const root = h('div', { position: 'relative', width: W, height: H }, [
  h('div', {
    position: 'absolute', left: PAD, top: PAD, width: SW + 2 * B, height: SH + 2 * B,
    borderRadius: recorte ? 22 : 44, background: recorte ? '#ffffff' : '#0f172a', padding: B, boxSizing: 'border-box',
    boxShadow: "0 8px 20px rgba(17,24,39,0.2)", border: recorte ? '1px solid rgba(17,24,39,0.14)' : 'none',
  }, tela),
]);
const font = readFileSync(join(ROOT, 'node_modules/@fontsource/inter/files/inter-latin-600-normal.woff'));
const svg = await satori(root, { width: W, height: H, fonts: [{ name: 'Inter', data: font, weight: 600, style: 'normal' }] });
const png = new Resvg(svg, { fitTo: { mode: 'zoom', value: 2 } }).render().asPng();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);
// Registro do que a imagem tem: o verificador confere se a legenda cita todos os números.
writeFileSync(out.replace(/\.png$/, '.json'), JSON.stringify({ destaques: destaques.length, numerados: numerar && destaques.length > 0 }) + '\n');
const dim = await sharp(png).metadata();
console.log(`✓ ${out}\n  ${dim.width}x${dim.height}, ${(png.length / 1024).toFixed(0)} KB — ${recorte ? 'cartão recortado' : 'celular'}, ${destaques.length} destaque(s)\n  ![descrição do que aparece e do que está destacado](../../assets/telas/${slug}-${nome}.png)\n  *${numerar ? destaques.map((_, i) => '`' + (i + 1) + '` …').join('.  \n  ') : 'Legenda.'}*`);
