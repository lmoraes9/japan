"""
Trilha do ranking dos gachapons que vai "estragando" junto com a imagem (meme do Sr. Incrível).

Cada cena do plano (abertura + itens) vira um trecho da música, no mesmo tempo do vídeo. Quanto
maior o `e` do item (0 a 1), mais grave, abafado, com eco, chiado de bits e tremido. O último item
também desacelera. Os trechos se emendam com um cruzamento curto, sem perder o sincronismo.

  python scripts/gacha-trilha.py trabalho/gacha.json entrada/extras/musicas/il-vento-doro.mp3 0.2
      → trabalho/gacha-trilha.wav, e o plano passa a apontar para ela (trilhaDe 0)
"""
import json
import subprocess
import sys

FPS = 30
X = 0.06  # cruzamento entre trechos (s)


def cadeia(e: float, lento: float) -> str:
    if e <= 0:
        return 'anull'
    f = [f'rubberband=pitch={1 - 0.42 * e:.3f}' + (f':tempo={lento}' if lento != 1 else '')]
    f.append(f'lowpass=f={max(520, 16000 * (1 - e) ** 2.2):.0f}')
    f.append(f'acrusher=bits={max(3, 16 - 13 * e):.1f}:mix={min(1, 1.1 * e):.2f}:samples={1 + 9 * e:.1f}')
    if e > 0.2:
        f.append(f'aecho=0.8:0.85:{60 + 500 * e:.0f}|{120 + 900 * e:.0f}:{0.2 + 0.4 * e:.2f}|{0.1 + 0.3 * e:.2f}')
    if e > 0.4:
        f.append(f'vibrato=f=4:d={0.45 * e:.2f}')
    f.append(f'volume={1 + 0.5 * e:.2f}')
    return ','.join(f)


def main() -> None:
    plano_arq, musica, inicio = sys.argv[1], sys.argv[2], float(sys.argv[3])
    p = json.load(open(plano_arq, encoding='utf8'))
    cenas = [(p['abertura']['q'], 0.0)] + [(i['q'], i.get('e', 0.0)) for i in p['itens']]
    n = len(cenas)
    partes, t = [], 0.0
    for k, (q, e) in enumerate(cenas):
        dur = q / FPS + (X if k < n - 1 else 0)
        lento = 0.75 if k == n - 1 else 1
        partes.append(f'[s{k}]atrim=start={t:.4f}:duration={dur * lento:.4f},asetpts=PTS-STARTPTS,{cadeia(e, lento)},apad,atrim=duration={dur:.4f},'
                      f'aformat=sample_rates=48000:channel_layouts=stereo[p{k}]')
        t += q / FPS
    g = [f'[0:a]asplit={n}' + ''.join(f'[s{k}]' for k in range(n))] + partes
    ant = 'p0'
    for k in range(1, n):
        g.append(f'[{ant}][p{k}]acrossfade=d={X}:c1=tri:c2=tri[x{k}]')
        ant = f'x{k}'
    saida = 'trabalho/gacha-trilha.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(inicio), '-i', musica,
                    '-filter_complex', ';'.join(g), '-map', f'[{ant}]', saida], check=True)
    p['trilha'], p['trilhaDe'] = saida, 0
    json.dump(p, open(plano_arq, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(saida, f'{t:.1f} s')


main()
