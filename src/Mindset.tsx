import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);

// Stylized brain drawn in SVG (pink cerebrum + gyri squiggles + cerebellum)
const Brain: React.FC<{size: number; gray?: boolean}> = ({size, gray}) => {
  const main = gray ? '#4a4a4a' : '#f27d6a';
  const dark = gray ? '#2b2b2b' : '#c94a3a';
  const light = gray ? '#6a6a6a' : '#ffa08c';
  const gyri = [
    'M60 70 q25-28 52-10 q28 16 8 38 q-18 20-42 6',
    'M150 45 q30-18 48 8 q16 24-8 38 q-24 12-40-10',
    'M235 60 q34-6 40 26 q4 30-28 34 q-28 2-30-26',
    'M55 135 q30-16 48 8 q14 22-12 34 q-26 10-40-14',
    'M145 125 q28-20 50 2 q20 20-2 40 q-24 18-46-4',
    'M240 140 q32-8 38 22 q4 28-26 32 q-26 2-28-24',
    'M95 200 q26-14 42 6 q14 18-8 30 q-22 10-36-10',
    'M195 205 q28-12 42 10 q12 20-12 30 q-22 8-34-12',
  ];
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 320 262">
      <path d="M70 215 C25 195 18 140 42 108 C30 68 62 38 98 40 C112 16 152 10 176 26 C205 8 244 22 254 48 C292 52 308 88 292 116 C312 146 296 190 262 202 C250 228 208 236 182 222 L150 230 C118 238 84 232 70 215 Z" fill={main} />
      <path d="M70 215 C25 195 18 140 42 108 C30 68 62 38 98 40 C90 90 92 160 110 228 C92 228 78 224 70 215Z" fill={light} opacity={0.55} />
      {gyri.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={dark} strokeWidth={7} strokeLinecap="round" opacity={0.75} />
      ))}
      <path d="M205 222 q40-6 52 14 q6 18-20 22 q-34 4-44-16 q-6-16 12-20Z" fill={dark} opacity={0.85} />
      <path d="M200 234 q22 8 46 2 M204 246 q20 6 40 0" stroke={main} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M238 252 q2 10-4 14" stroke={dark} strokeWidth={8} fill="none" strokeLinecap="round" />
    </svg>
  );
};

const Zigzag: React.FC<{x: number; y: number; opacity: number}> = ({x, y, opacity}) => (
  <svg style={{position: 'absolute', left: x, top: y, opacity}} width={44} height={18} viewBox="0 0 44 18">
    <polyline points="2,14 12,4 20,12 30,3 42,12" fill="none" stroke="#333" strokeWidth={3} />
  </svg>
);

const WordList: React.FC<{words: string[]; start: number; x: number; y: number; exitAt?: number}> = ({words, start, x, y, exitAt}) => {
  const frame = useCurrentFrame();
  const exitX = exitAt ? interpolate(frame, [exitAt, exitAt + 22], [0, -420], {...clamp, easing: Easing.in(Easing.cubic)}) : 0;
  return (
    <div style={{position: 'absolute', left: x + exitX, top: y, fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: 47, lineHeight: 1.28, color: '#111'}}>
      {words.map((w, i) => {
        const t = start + i * 20;
        const o = fade(frame, t, t + 14);
        const dy = interpolate(frame, [t, t + 16], [16, 0], clamp);
        return <div key={w} style={{opacity: o, transform: `translateY(${dy}px)`}}>·{w}</div>;
      })}
    </div>
  );
};

export const Mindset: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Title scene
  const titleIn = spring({frame, fps, config: {damping: 200}, durationInFrames: 22});
  const titleOut = fade(frame, 72, 92);
  const subtitle = ['operates', 'in', 'two', 'distinct', 'modes'];
  const lineH = interpolate(frame, [8, 40], [0, 430], clamp);

  // Brain journey: rise -> center-right grow -> pan left large
  const brainY = interpolate(frame, [58, 92, 165, 200], [1360, 700, 470, 430], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const brainX = interpolate(frame, [58, 92, 165, 200], [330, 320, 250, -190], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const brainScale = interpolate(frame, [58, 92, 165, 200], [0.85, 1.0, 1.45, 1.85], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const breathe = 1 + Math.sin(frame / 14) * 0.008;
  const arcO = fade(frame, 88, 115);
  const endFade = fade(frame, 284, 296);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#f4f4f4 0%,#e9e9e9 55%,#f7f7f7 100%)', overflow: 'hidden'}}>
      {/* giant gray arc ring */}
      <div style={{position: 'absolute', left: -260, top: 60, width: 980, height: 980, borderRadius: '50%', border: '54px solid rgba(0,0,0,0.07)', opacity: arcO}} />
      {/* dot grid */}
      <div style={{position: 'absolute', left: 60, top: 760, width: 600, height: 420, opacity: arcO * 0.5, backgroundImage: 'radial-gradient(rgba(0,0,0,0.18) 1.6px, transparent 1.6px)', backgroundSize: '22px 22px'}} />

      <div style={{position: 'absolute', right: 56, top: 108, fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 19, color: '#222'}}>@frameco</div>

      {/* Title */}
      <div style={{position: 'absolute', left: 0, top: 330, width: '100%', opacity: (1 - titleOut), transform: `translateY(${-titleOut * 60}px) scale(${0.96 + titleIn * 0.04})`}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 800, fontSize: 132, letterSpacing: -4, color: '#111', lineHeight: 1}}>
          <span style={{position: 'relative'}}>br<span style={{position: 'absolute', left: 2, top: -6, fontSize: 22, letterSpacing: 0}}>our</span></span>
          <span style={{margin: '0 2px', transform: 'translateY(6px)'}}><Brain size={104} gray /></span>
          <span>ins</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 9, marginTop: 14, fontFamily: 'Arial, sans-serif', fontSize: 27, color: '#222'}}>
          {subtitle.map((w, i) => {
            const t = 18 + i * 11;
            const isModes = w === 'modes';
            return (
              <span key={w} style={{opacity: fade(frame, t, t + 9), color: isModes ? '#f0564a' : '#222', fontWeight: isModes ? 800 : 400, fontSize: isModes ? 34 : 27, transform: `translateY(${isModes ? -4 : 0}px)`}}>{w}</span>
            );
          })}
        </div>
      </div>
      {/* vertical line under title brain */}
      <div style={{position: 'absolute', left: 358, top: 478, width: 2, height: lineH, background: 'rgba(0,0,0,0.35)', opacity: 1 - titleOut}} />
      <Zigzag x={interpolate(frame, [10, 80], [520, 90], clamp)} y={150} opacity={0.8 * (1 - titleOut)} />
      <Zigzag x={interpolate(frame, [25, 90], [700, 600], clamp)} y={640} opacity={0.8 * (1 - titleOut)} />

      {/* Pink brain */}
      <div style={{position: 'absolute', left: brainX, top: brainY, transform: `scale(${brainScale * breathe})`, transformOrigin: 'top left', filter: 'drop-shadow(0 24px 24px rgba(0,0,0,0.14))'}}>
        <Brain size={380} />
      </div>

      <WordList words={['Fast', 'Automatic', 'Unconscious']} start={102} x={42} y={150} exitAt={168} />
      <WordList words={['Slow', 'Conscious', 'Effortfull']} start={198} x={400} y={880} />

      <AbsoluteFill style={{background: '#e8e8e8', opacity: endFade * 0.55}} />
    </AbsoluteFill>
  );
};
