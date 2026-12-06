/**
 * Edit avulso: ranking dos gachapons da viagem, do mais normal ao mais esquisito.
 * Foto da máquina em tela cheia, cápsula com a posição no canto, legenda embaixo
 * (o que é + uma linha de comentário) e o "esquisitômetro" enchendo no topo. Perto do fim tudo
 * vai ficando "zoado" como no meme do Sr. Incrível: preto e branco, escuro, granulado, tremendo e
 * deformado (`e` de 0 a 1 em cada item; a trilha distorcida sai pronta de scripts/gacha-trilha.py).
 *
 *   npm run natal -- trabalho/gacha.json [--previa]   (o plano diz "composicao": "Gacha")
 */
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, Series, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import '@fontsource/shippori-mincho/800.css';

export const FPS_GACHA = 30;

export type ItemGacha = {
  arquivo: string;
  /** quadros */
  q: number;
  /** posição no ranking (1 = o mais esquisito) */
  pos: number;
  nome: string;
  nota?: string;
  /** quanto a cena está "zoada" (0 normal, 1 o fundo do poço do meme) */
  e?: number;
};
export type PlanoGacha = {
  titulo: string;
  subtitulo?: string;
  /** foto de fundo da abertura e quadros dela */
  abertura: { arquivo: string; q: number };
  itens: ItemGacha[];
  trilha?: string;
  trilhaDe?: number;
};

export const duracaoGacha = (p: PlanoGacha) => Math.max(1, p.abertura.q + p.itens.reduce((s, i) => s + i.q, 0));

const VERMELHO = '#E8392F';
const AMARELO = '#FFD23F';
const TINTA = '#1B1B1F';
const FONTE = '"Zen Maru Gothic", sans-serif';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Foto: React.FC<{ arquivo: string; q: number; desfoque?: number }> = ({ arquivo, q, desfoque = 0 }) => {
  const f = useCurrentFrame();
  const escala = interpolate(f, [0, q], [1.02, 1.08]);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <Img
        src={staticFile(arquivo)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${escala})`, filter: desfoque ? `blur(${desfoque}px) brightness(.7)` : 'saturate(1.12) contrast(1.04)' }}
      />
    </AbsoluteFill>
  );
};

/** cápsula de gachapon (metade vermelha, metade transparente) com o número */
const Capsula: React.FC<{ pos: number }> = ({ pos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 9, stiffness: 160 } });
  const top = pos <= 3;
  const d = top ? 300 : 230;
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 50,
        width: d,
        height: d,
        borderRadius: '50%',
        background: `linear-gradient(180deg, ${top ? AMARELO : VERMELHO} 0 50%, rgba(255,255,255,.92) 50% 100%)`,
        border: `8px solid ${TINTA}`,
        boxShadow: '0 14px 30px rgba(0,0,0,.45)',
        transform: `scale(${s}) rotate(${interpolate(s, [0, 1], [-160, -8])}deg)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ position: 'absolute', left: -8, right: -8, top: d / 2 - 12, height: 8, background: TINTA }} />
      <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: top ? 150 : 120, color: TINTA, lineHeight: 1, letterSpacing: '-0.04em', WebkitTextStroke: '3px #fff', paintOrder: 'stroke' }}>
        <span style={{ fontSize: top ? 70 : 56, verticalAlign: 'top' }}>#</span>
        {pos}
      </div>
    </div>
  );
};

/** "esquisitômetro": barra no topo que enche conforme o ranking sobe */
const Medidor: React.FC<{ nivel: number; antes: number }> = ({ nivel, antes }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, 14], [antes, nivel], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: 'absolute', top: 60, left: 50, right: 50 }}>
      <div style={{ fontFamily: FONTE, fontWeight: 900, fontSize: 30, color: '#fff', letterSpacing: '0.12em', textShadow: '0 2px 8px rgba(0,0,0,.6)', marginBottom: 8 }}>ESQUISITÔMETRO</div>
      <div style={{ height: 26, borderRadius: 13, background: 'rgba(0,0,0,.45)', border: '3px solid #fff', overflow: 'hidden' }}>
        <div style={{ width: `${v * 100}%`, height: '100%', background: `linear-gradient(90deg, #6FD08C, ${AMARELO} 55%, ${VERMELHO})`, backgroundSize: `${100 / Math.max(v, 0.01)}% 100%` }} />
      </div>
    </div>
  );
};

/** número pseudoaleatório estável por quadro */
const ruido = (k: number) => {
  const x = Math.sin(k * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

/** meme do Sr. Incrível: quanto maior `e`, mais preto e branco, escuro, granulado, tremido e deformado */
const Zoado: React.FC<{ e: number; q: number; id: string; children: React.ReactNode; legenda?: React.ReactNode }> = ({ e, q, id, children, legenda }) => {
  const f = useCurrentFrame();
  if (e <= 0)
    return (
      <>
        {children}
        {legenda}
      </>
    );
  const t = Math.floor(f / 2);
  const e2 = e * e;
  const amp = 26 * e2;
  const dx = (ruido(t) - 0.5) * amp;
  const dy = (ruido(t + 99) - 0.5) * amp;
  const rot = (ruido(t + 7) - 0.5) * 2 * e2;
  const zoom = 1 + (0.02 + 0.22 * e2) * interpolate(f, [0, q], [0, 1], clamp);
  const pisca = e > 0.5 && ruido(f + 3) < 0.1 * e ? 0.55 : 1;
  const deforma = 46 * e2 * e;
  const filtro = [
    `grayscale(${Math.min(1, e * 1.3)})`,
    `contrast(${1 + 0.9 * e})`,
    `brightness(${(1 - 0.42 * e) * pisca})`,
    deforma > 1 ? `url(#${id})` : '',
  ].join(' ');
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.022" numOctaves={2} seed={t % 97} />
          <feDisplacementMap in="SourceGraphic" scale={deforma} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: filtro, transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${zoom})` }}>{children}</AbsoluteFill>
      {/* grão de filme velho */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.55 * e, mixBlendMode: 'overlay' }}>
        <filter id={`${id}-g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 113} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id}-g)`} />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) ${62 - 32 * e}%, rgba(0,0,0,${0.35 + 0.6 * e}) 100%)` }} />
      {/* a legenda treme e perde a cor, mas não deforma: precisa dar para ler */}
      <AbsoluteFill style={{ filter: `grayscale(${Math.min(1, e * 1.3)}) brightness(${pisca})`, transform: `translate(${dx * 0.6}px, ${dy * 0.6}px) rotate(${rot}deg)` }}>{legenda}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Legenda: React.FC<{ nome: string; nota?: string; top: boolean; sombrio: boolean }> = ({ nome, nota, top, sombrio }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 3, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <div
      style={{
        position: 'absolute',
        left: 50,
        right: 50,
        bottom: 300,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        transform: `translateY(${(1 - s) * 140}px)`,
        opacity: s,
      }}
    >
      <div
        style={{
          background: sombrio ? '#0b0b0b' : top ? AMARELO : '#fff',
          color: sombrio ? '#f2f2f2' : TINTA,
          fontFamily: sombrio ? '"Shippori Mincho", serif' : FONTE,
          fontWeight: sombrio ? 800 : 900,
          fontSize: sombrio ? 66 : 62,
          lineHeight: 1.12,
          padding: '18px 30px',
          borderRadius: 26,
          border: `6px solid ${sombrio ? '#f2f2f2' : TINTA}`,
          boxShadow: `10px 10px 0 ${sombrio ? '#000' : TINTA}`,
        }}
      >
        {nome}
      </div>
      {nota && (
        <div
          style={{
            marginTop: 26,
            background: TINTA,
            color: '#fff',
            fontFamily: sombrio ? '"Shippori Mincho", serif' : FONTE,
            fontWeight: 700,
            fontSize: 42,
            lineHeight: 1.25,
            padding: '14px 26px',
            borderRadius: 20,
            opacity: interpolate(f, [10, 18], [0, 1], clamp),
          }}
        >
          {nota}
        </div>
      )}
    </div>
  );
};

const Abertura: React.FC<{ titulo: string; subtitulo?: string; arquivo: string; q: number }> = ({ titulo, subtitulo, arquivo, q }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const linhas = titulo.split('\n');
  return (
    <AbsoluteFill>
      <Foto arquivo={arquivo} q={q} desfoque={10} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingBottom: 120 }}>
        {linhas.map((l, i) => {
          const s = spring({ frame: f - 3 - i * 5, fps, config: { damping: 10, stiffness: 150 } });
          return (
            <div
              key={i}
              style={{
                fontFamily: FONTE,
                fontWeight: 900,
                fontSize: 118,
                lineHeight: 1.05,
                color: i === linhas.length - 1 ? AMARELO : '#fff',
                WebkitTextStroke: `10px ${TINTA}`,
                paintOrder: 'stroke',
                transform: `scale(${s}) rotate(${i % 2 ? 3 : -3}deg)`,
                textAlign: 'center',
              }}
            >
              {l}
            </div>
          );
        })}
        {subtitulo && (
          <div
            style={{
              marginTop: 40,
              background: VERMELHO,
              color: '#fff',
              fontFamily: FONTE,
              fontWeight: 900,
              fontSize: 46,
              padding: '14px 30px',
              borderRadius: 40,
              border: `5px solid ${TINTA}`,
              opacity: interpolate(f, [16, 24], [0, 1], clamp),
            }}
          >
            {subtitulo}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** fim: apaga para o preto */
const Escurece: React.FC<{ q: number }> = ({ q }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [q - 24, q - 4], [0, 1], clamp) }} />;
};

export const Gacha: React.FC<PlanoGacha> = (p) => {
  const n = duracaoGacha(p);
  const total = p.itens.length ? Math.max(...p.itens.map((i) => i.pos)) : 1;
  const nivel = (pos: number) => (total - pos + 1) / total;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Series>
        <Series.Sequence durationInFrames={p.abertura.q}>
          <Abertura titulo={p.titulo} subtitulo={p.subtitulo} arquivo={p.abertura.arquivo} q={p.abertura.q} />
        </Series.Sequence>
        {p.itens.map((it, k) => (
          <Series.Sequence key={k} durationInFrames={it.q}>
            <Zoado
              e={it.e ?? 0}
              q={it.q}
              id={`zoado-${k}`}
              legenda={<Legenda nome={it.nome} nota={it.nota} top={it.pos <= 3} sombrio={(it.e ?? 0) >= 0.6} />}
            >
              <Foto arquivo={it.arquivo} q={it.q} />
              <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,.6) 100%)' }} />
              <Medidor nivel={nivel(it.pos)} antes={k ? nivel(p.itens[k - 1].pos) : 0} />
              <Capsula pos={it.pos} />
            </Zoado>
            {k === p.itens.length - 1 && <Escurece q={it.q} />}
          </Series.Sequence>
        ))}
      </Series>
      {p.trilha && (
        <Audio
          src={staticFile(p.trilha)}
          trimBefore={Math.round((p.trilhaDe ?? 0) * FPS_GACHA)}
          volume={(f) => interpolate(f, [0, 4, n - 45, n], [0, 1, 1, 0], clamp)}
        />
      )}
    </AbsoluteFill>
  );
};
