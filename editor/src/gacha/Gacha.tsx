/**
 * Edit avulso: ranking dos gachapons da viagem, do mais normal ao mais esquisito.
 * Foto da máquina em tela cheia, cápsula com a posição no canto, legenda embaixo
 * (o que é + uma linha de comentário) e o "esquisitômetro" enchendo no topo.
 *
 *   npm run natal -- trabalho/gacha.json [--previa]   (o plano diz "composicao": "Gacha")
 */
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, Series, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';

export const FPS_GACHA = 30;

export type ItemGacha = {
  arquivo: string;
  /** quadros */
  q: number;
  /** posição no ranking (1 = o mais esquisito) */
  pos: number;
  nome: string;
  nota?: string;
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

const Legenda: React.FC<{ nome: string; nota?: string; top: boolean }> = ({ nome, nota, top }) => {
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
          background: top ? AMARELO : '#fff',
          color: TINTA,
          fontFamily: FONTE,
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.12,
          padding: '18px 30px',
          borderRadius: 26,
          border: `6px solid ${TINTA}`,
          boxShadow: `10px 10px 0 ${TINTA}`,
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
            fontFamily: FONTE,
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
            <Foto arquivo={it.arquivo} q={it.q} />
            <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,.6) 100%)' }} />
            <Medidor nivel={nivel(it.pos)} antes={k ? nivel(p.itens[k - 1].pos) : 0} />
            <Capsula pos={it.pos} />
            <Legenda nome={it.nome} nota={it.nota} top={it.pos <= 3} />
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
