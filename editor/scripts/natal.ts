/**
 * Renderiza o edit avulso "Preparando o Natal" (composição Natal, visual próprio, nada da viagem).
 *
 *   npm run natal -- trabalho/natal.json            → saida/natal.mp4
 *   npm run natal -- trabalho/natal.json --previa   → saida/natal-previa.jpg (um quadro por cena)
 *
 * Serve para qualquer edit avulso: "composicao" no plano escolhe a composição (padrão Natal; Gacha
 * para o ranking dos gachapons). Todo campo "arquivo" e a "trilha" do plano vão para o public.
 */
import { copyFileSync, existsSync, linkSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import type { PlanoNatal } from '../src/natal/Natal.tsx';
import { ffmpeg, navegador } from './lib/ferramentas.ts';

const args = process.argv.slice(2);
const arquivo = args.find((a) => !a.startsWith('--')) ?? 'trabalho/natal.json';
const previa = args.includes('--previa');
const nome = basename(arquivo, '.json'); // natal.json → saida/natal.mp4, natal-longo.json → saida/natal-longo.mp4
const plano = JSON.parse(readFileSync(arquivo, 'utf8')) as PlanoNatal & { composicao?: string; abertura?: { q: number } };
const usados = new Set<string>();
const coleta = (o: unknown): void => {
  if (Array.isArray(o)) o.forEach(coleta);
  else if (o && typeof o === 'object')
    for (const [k, v] of Object.entries(o)) {
      if ((k === 'arquivo' || k === 'trilha') && typeof v === 'string') usados.add(v);
      else coleta(v);
    }
};
coleta(plano);

const publico = resolve(`trabalho/publico-${nome}${previa ? '-previa' : ''}`);
rmSync(publico, { recursive: true, force: true });
for (const u of usados) {
  if (!existsSync(u)) throw new Error(`não existe: ${u}`);
  const d = join(publico, u);
  mkdirSync(dirname(d), { recursive: true });
  try {
    linkSync(u, d);
  } catch {
    copyFileSync(u, d);
  }
}

const serveUrl = await bundle({ entryPoint: resolve('src/index.ts'), publicDir: publico });
const inputProps = plano as unknown as Record<string, unknown>;
const composition = await selectComposition({ serveUrl, id: plano.composicao ?? 'Natal', inputProps, browserExecutable: navegador });
mkdirSync('saida', { recursive: true });

if (previa) {
  // um quadro de cada cena, já com o texto inteiro na tela
  const marcos: number[] = [];
  let t = plano.abertura?.q ?? 0;
  if (t) marcos.push(Math.min(t - 1, 24));
  for (const i of plano.itens) {
    marcos.push(t + Math.min(i.q - 1, 24));
    t += i.q;
  }
  const quadros: string[] = [];
  for (const [k, q] of marcos.entries()) {
    const out = join('trabalho', `previa-natal-${k}.png`);
    await renderStill({ composition, serveUrl, inputProps, frame: Math.min(q, composition.durationInFrames - 1), output: out, scale: 0.25, browserExecutable: navegador });
    quadros.push(out);
  }
  const col = Math.min(6, quadros.length);
  const lin = Math.ceil(quadros.length / col);
  const pads = Array.from({ length: col * lin - quadros.length }, () => ['-f', 'lavfi', '-i', 'color=c=black:s=270x480']).flat();
  const total = col * lin;
  const layout = Array.from({ length: total }, (_, k) => `${(k % col) * 270}_${Math.floor(k / col) * 480}`).join('|');
  ffmpeg([...quadros.flatMap((q) => ['-i', q]), ...pads, '-filter_complex', `xstack=inputs=${total}:layout=${layout}`, '-frames:v', '1', '-update', '1', join('saida', `${nome}-previa.jpg`)]);
  quadros.forEach((q) => rmSync(q));
  console.log(`saida/${nome}-previa.jpg`);
} else {
  const out = join('saida', `${nome}.mp4`);
  let ultimo = -1;
  await renderMedia({
    composition,
    serveUrl,
    inputProps,
    codec: 'h264',
    crf: 20,
    offthreadVideoCacheSizeInBytes: 512 * 1024 * 1024,
    concurrency: 2,
    outputLocation: out,
    browserExecutable: navegador,
    onProgress: ({ progress }) => {
      const p = Math.floor(progress * 10);
      if (p !== ultimo) {
        ultimo = p;
        process.stdout.write(`${p * 10}% `);
      }
    },
  });
  console.log(`\n${out} · ${(composition.durationInFrames / 30).toFixed(1)} s`);
}
rmSync(serveUrl, { recursive: true, force: true });
