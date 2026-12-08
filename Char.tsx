import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Layer, useT} from './ui';

const LOOKS: any = {
  arif_office: {skin: '#E9BE97', hair: '#1A1A1A', top: '#8EC9EE', bottom: '#8C8C8C', hs: 'short', bag: true},
  arif_home: {skin: '#E9BE97', hair: '#1A1A1A', top: '#FFFFFF', bottom: '#5E8C61', hs: 'short', long: true, skirt: true},
  baba: {skin: '#D9A982', hair: '#9A9A9A', top: '#D8C59B', bottom: '#B5651D', hs: 'short', glasses: true, skirt: true, check: true},
  ma: {skin: '#E2B48E', top: '#F4F1EA', bottom: '#F4F1EA', saree: true, skirt: true, hs: 'cover'},
  rahim: {skin: '#D6A57C', top: '#8E8E8E', bottom: '#6F7F9E', cap: true, beard: true, skirt: true, gamcha: true, hs: 'none'},
  kid1: {skin: '#E5B58F', hair: '#222', top: '#F26B5B', bottom: '#3F72AF', hs: 'messy'},
  kid2: {skin: '#E2B48E', hair: '#2B2B2B', top: '#F6C453', bottom: '#F6C453', hs: 'bob', skirt: true},
  kid3: {skin: '#E9BE97', hair: '#3A2A1E', top: '#6CC4A1', bottom: '#E6677E', hs: 'messy'},
  extra1: {skin: '#D9A982', hair: '#333', top: '#C87F5F', bottom: '#555', hs: 'short'},
  extra2: {skin: '#E2B48E', hair: '#2B2B2B', top: '#7BA05B', bottom: '#7A5C3E', hs: 'messy'},
};
const S = '#222222';
const sw = 2.6;

const Prop = ({p, f}: any) => {
  if (p === 'khata') return <g><rect x="-6" y="-44" width="48" height="60" fill="#FFFDF5" stroke={S} strokeWidth={sw} /><rect x="-6" y="-44" width="8" height="60" fill="#C0392B" stroke={S} strokeWidth={sw} /><path d="M10 -30 H34 M10 -18 H34 M10 -6 H28" stroke={S} strokeWidth="2.5" /></g>;
  if (p === 'cup') return <g><rect x="-15" y="-28" width="30" height="28" rx="7" fill="#F5F5F5" stroke={S} strokeWidth={sw} /><circle cx="18" cy="-14" r="8" fill="none" stroke={S} strokeWidth={sw} /><path d={`M-6 -36 Q${-2 + Math.sin(f / 5) * 4} -46 -6 -54`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>;
  return null;
};

export const Char: React.FC<any> = ({who, x, y, s = 2.2, mood = 'neutral', talk = [], pose = 'stand', prop, sit = false, flip = false, tremble = 0, walk = false, off = 0, opacity = 1}) => {
  const f = useCurrentFrame();
  const T = useT();
  const L = LOOKS[who];
  const talking = talk.some((r: any) => T >= r[0] && T <= r[1]);
  const lvl = talking ? [1, 2, 0, 2, 1, 0][Math.floor(f / 4) % 6] : 0;
  const bob = Math.sin((f + off * 13) / 18) * 4;
  const tx = tremble ? Math.sin(f * 2.3) * tremble : 0;
  const blink = (f + off * 29) % 96 < 5;
  const step = walk ? (Math.floor(f / 7) % 2 ? 1 : -1) : 0;
  const A: any = {stand: [8, -8], point: [8, -88], hold: [10, -42], cheer: [150, -150], think: [8, -148], wave: [8, -140 + Math.sin(f / 3) * 14], down: [4, -4], play: [34, -34]};
  const [aL, aR] = A[pose] || A.stand;
  const id = 'chk' + who + off;
  const bodyH = sit ? 104 : L.long ? 186 : 140;
  const st: any = {fill: 'none', stroke: S, strokeWidth: 3.5, strokeLinecap: 'round'};
  const brows: any = {neutral: [0, 0, 0], happy: [-4, 4, -2], sad: [-14, 14, 0], cry: [-18, 18, 0], angry: [16, -16, 0], surprised: [0, 0, -9], think: [-10, 4, -2]};
  const [bl, br, bdy] = brows[mood] || brows.neutral;
  const mouths: any = {
    neutral: <path d="M-11 92 L11 92" {...st} />,
    happy: <path d="M-17 86 Q0 106 17 86" {...st} />,
    sad: <path d="M-14 96 Q0 82 14 96" {...st} />,
    cry: <path d="M-14 98 Q0 80 14 98" {...st} />,
    angry: <path d="M-13 94 Q0 86 13 94" {...st} />,
    surprised: <ellipse cx="0" cy="92" rx="8" ry="10" fill="#7A1F1F" stroke={S} strokeWidth="2.5" />,
    think: <path d="M-12 92 Q-4 86 3 92 T14 90" {...st} />,
  };
  const mouth = lvl > 0 ? <ellipse cx="0" cy="92" rx={lvl === 1 ? 9 : 12} ry={lvl === 1 ? 6 : 13} fill="#7A1F1F" stroke={S} strokeWidth="2.5" /> : mouths[mood] || mouths.neutral;
  const eyeRy = blink ? 1 : mood === 'surprised' ? 10 : 8;
  const arm = (sx: number, ang: number, withProp: boolean) => (
    <g transform={`translate(${sx},128) rotate(${ang})`}>
      <rect x="-11" y="-6" width="22" height="90" rx="11" fill={L.skin} stroke={S} strokeWidth={sw} />
      <rect x="-11" y="-6" width="22" height={L.kid ? 36 : 44} rx="11" fill={L.top} stroke={S} strokeWidth={sw} />
      <circle cx="0" cy="86" r="13" fill={L.skin} stroke={S} strokeWidth={sw} />
      {withProp && prop && <g transform={`translate(0,86) rotate(${-ang})`}><Prop p={prop} f={f} /></g>}
    </g>
  );
  return (
    <Layer>
      <g transform={`translate(${x + tx},${y}) scale(${flip ? -s : s},${s}) translate(0,${-360 + bob})`} opacity={opacity}>
        {L.check && <defs><pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill={L.bottom} /><path d="M0 8H16M8 0V16" stroke="#7A3D10" strokeWidth="3" /></pattern></defs>}
        {sit ? (
          <ellipse cx="0" cy="318" rx="80" ry="32" fill={L.bottom} stroke={S} strokeWidth={sw} />
        ) : L.skirt ? (
          <>
            <path d="M-46 228 L46 228 L58 346 L-58 346 Z" fill={L.check ? `url(#${id})` : L.bottom} stroke={S} strokeWidth={sw} strokeLinejoin="round" />
            {L.saree && <path d="M-56 322 L56 322 L58 346 L-58 346 Z" fill="#C0504D" stroke={S} strokeWidth={sw} />}
            <ellipse cx="-20" cy="349" rx="17" ry="8" fill="#333" /><ellipse cx="20" cy="349" rx="17" ry="8" fill="#333" />
          </>
        ) : (
          [-1, 1].map((k) => (
            <g key={k} transform={`rotate(${step * k * 14} ${k * 19} 236)`}>
              <rect x={k * 19 - 13} y="232" width="26" height="116" rx="13" fill={L.bottom} stroke={S} strokeWidth={sw} />
              <ellipse cx={k * 19} cy="349" rx="18" ry="9" fill="#333" />
            </g>
          ))
        )}
        <rect x="-44" y="106" width="88" height={bodyH} rx="30" fill={L.top} stroke={S} strokeWidth={sw} />
        {L.saree && <path d="M-40 112 L44 196 L44 226 L-44 138 Z" fill="#D86F5F" stroke={S} strokeWidth={sw} strokeLinejoin="round" />}
        {L.bag && <><path d="M-36 112 L40 232" stroke="#6B4423" strokeWidth="8" /><rect x="26" y="222" width="52" height="46" rx="8" fill="#8B5A2B" stroke={S} strokeWidth={sw} /></>}
        {L.gamcha && <path d="M-32 112 Q0 152 32 112" stroke="#E8E8E8" strokeWidth="12" fill="none" />}
        {arm(-44, aL, false)}
        <rect x="-11" y="98" width="22" height="18" fill={L.skin} stroke={S} strokeWidth={sw} />
        {L.beard && <path d="M-42 66 Q-44 124 0 126 Q44 124 42 66 Q22 94 0 94 Q-22 94 -42 66Z" fill="#F4F4F4" stroke={S} strokeWidth={sw} />}
        <ellipse cx="0" cy="60" rx="46" ry="50" fill={L.skin} stroke={S} strokeWidth={sw} />
        {L.beard && <path d="M-42 66 Q-44 124 0 126 Q44 124 42 66 Q22 94 0 94 Q-22 94 -42 66Z" fill="#F4F4F4" stroke={S} strokeWidth={sw} />}
        {mood === 'happy' && <><circle cx="-30" cy="78" r="8" fill="#F28B82" opacity="0.5" /><circle cx="30" cy="78" r="8" fill="#F28B82" opacity="0.5" /></>}
        {mood === 'surprised' && <><ellipse cx="-17" cy="60" rx="11" ry="13" fill="#fff" stroke={S} strokeWidth="2" /><ellipse cx="17" cy="60" rx="11" ry="13" fill="#fff" stroke={S} strokeWidth="2" /></>}
        <ellipse cx="-17" cy="60" rx="6.5" ry={eyeRy} fill={S} /><ellipse cx="17" cy="60" rx="6.5" ry={eyeRy} fill={S} />
        <line x1="-29" y1="44" x2="-8" y2="44" stroke={S} strokeWidth="4.5" strokeLinecap="round" transform={`translate(0,${bdy}) rotate(${bl} -18 44)`} />
        <line x1="8" y1="44" x2="29" y2="44" stroke={S} strokeWidth="4.5" strokeLinecap="round" transform={`translate(0,${bdy}) rotate(${br} 18 44)`} />
        {mouth}
        {(mood === 'cry' || mood === 'sad') && [-1, 1].map((k) => <ellipse key={k} cx={k * 24} cy={74 + ((f + (k > 0 ? 12 : 0)) % 30)} rx="4" ry="6" fill="#5CC8FF" opacity={mood === 'cry' ? 0.9 : 0.5} stroke={S} strokeWidth="1" />)}
        {L.hs === 'short' && <path d="M-47 56 Q-54 2 0 2 Q54 2 47 56 Q40 24 0 26 Q-40 24 -47 56Z" fill={L.hair} stroke={S} strokeWidth={sw} />}
        {L.hs === 'messy' && <path d="M-47 56 Q-52 14 -40 22 L-32 -8 L-18 16 L-6 -12 L6 14 L18 -10 L28 16 L42 -4 L46 24 Q54 38 47 56 Q40 24 0 26 Q-40 24 -47 56Z" fill={L.hair} stroke={S} strokeWidth={sw} strokeLinejoin="round" />}
        {L.hs === 'bob' && <path d="M-50 70 Q-60 -2 0 -2 Q60 -2 50 70 L50 98 Q40 74 40 50 Q0 28 -40 50 Q-40 74 -50 98Z" fill={L.hair} stroke={S} strokeWidth={sw} />}
        {L.hs === 'cover' && <><path d="M-54 78 Q-62 -4 0 -6 Q62 -4 54 78 L56 124 Q46 90 44 62 Q0 30 -44 62 Q-46 90 -56 124Z" fill="#F4F1EA" stroke={S} strokeWidth={sw} strokeLinejoin="round" /><circle cx="0" cy="34" r="5" fill="#D32F2F" /></>}
        {L.cap && <><path d="M-42 28 Q-42 0 0 0 Q42 0 42 28 Z" fill="#fff" stroke={S} strokeWidth={sw} /><rect x="-44" y="24" width="88" height="10" rx="5" fill="#fff" stroke={S} strokeWidth={sw} /></>}
        {L.glasses && <><circle cx="-17" cy="60" r="14" fill="rgba(255,255,255,0.25)" stroke={S} strokeWidth="3.5" /><circle cx="17" cy="60" r="14" fill="rgba(255,255,255,0.25)" stroke={S} strokeWidth="3.5" /><path d="M-3 58 H3" stroke={S} strokeWidth="3.5" /></>}
        {arm(44, aR, true)}
      </g>
    </Layer>
  );
};

export const Harmonium: React.FC<any> = ({x, y, s = 1, rot = 0, open = 0, cloth = 1, dust = 0, wrong = false}) => {
  const ks = [...Array(12).keys()];
  const blacks = [1, 2, 4, 5, 6, 8, 9, 11];
  return (
    <Layer>
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
        <rect x="-200" y="-190" width="400" height="190" rx="16" fill="#8B5A2B" stroke={S} strokeWidth="5" />
        <rect x="-186" y="-176" width="372" height="120" rx="8" fill="#5A381B" />
        {ks.map((k) => <rect key={k} x={-180 + k * 30} y="-160" width="30" height="100" fill={wrong && k === 6 ? '#FF6B6B' : '#fff'} stroke={S} strokeWidth="2.5" />)}
        {blacks.map((k) => <rect key={k} x={-180 + k * 30 - 9} y="-160" width="18" height="58" fill="#222" />)}
        <path d="M-200 -30 H200 M-200 -14 H200" stroke="#5A381B" strokeWidth="4" />
        <g transform={`translate(0,-190) scale(1,${Math.max(0.02, 1 - open)})`}>
          <rect x="-200" y="0" width="400" height="152" rx="16" fill="#A06A33" stroke={S} strokeWidth="5" />
          <rect x="-30" y="60" width="60" height="14" rx="7" fill="#5A381B" />
        </g>
        {cloth > 0 && (
          <g transform={`translate(0,${-(1 - cloth) * 160})`} opacity={Math.min(1, cloth * 2)}>
            <path d="M-214 -214 L214 -214 L214 -120 Q196 -100 184 -130 L-184 -130 Q-196 -100 -214 -120Z" fill="#C62828" stroke={S} strokeWidth="5" strokeLinejoin="round" />
            {dust > 0 && <path d="M-214 -214 L214 -214 L214 -120 Q196 -100 184 -130 L-184 -130 Q-196 -100 -214 -120Z" fill="#B9B3A5" opacity={dust * 0.8} />}
          </g>
        )}
        {dust > 0 && [...Array(10).keys()].map((i) => <circle key={i} cx={-180 + i * 40} cy={-230 - (i % 3) * 18} r={4 + (i % 2) * 2} fill="#CFC8B8" opacity={dust * 0.8} />)}
      </g>
    </Layer>
  );
};
