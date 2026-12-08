import React, {createContext, useContext} from 'react';
import {AbsoluteFill, useCurrentFrame, spring, interpolate} from 'remotion';
import {loadFont} from '@remotion/google-fonts/HindSiliguri';
import {FPS, CAPS, HIDE} from './data';

export const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['bengali', 'latin']});

// সিনের শুরুর সময় (সেকেন্ড) — যাতে সব টাইমিং SRT-র অ্যাবসোলিউট সময়ে লেখা যায়
export const SceneCtx = createContext(0);
export const useT = () => {
  const f = useCurrentFrame();
  return useContext(SceneCtx) + f / FPS;
};
export const useIn = (s: number, damping = 12) => {
  const T = useT();
  const f = (T - s) * FPS;
  if (f < 0) return 0;
  return spring({frame: f, fps: FPS, config: {damping}});
};
export const pick = (T: number, arr: any[]) => {
  let v = arr[0][1];
  for (const [t, m] of arr) if (T >= t) v = m;
  return v;
};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as any;

export const Layer: React.FC<any> = ({children}) => (
  <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice"
    style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%'}}>{children}</svg>
);

export const Fade: React.FC<any> = ({s, e = 1e9, children}) => {
  const T = useT();
  if (T < s || T > e) return null;
  return <AbsoluteFill style={{opacity: interpolate(T, [s, s + 0.4], [0, 1], clamp)}}>{children}</AbsoluteFill>;
};

export const Cam: React.FC<any> = ({keys = [], children}) => {
  const T = useT();
  let z = 1, ox = 540, oy = 960;
  for (const [s, e, z0, z1, x, y] of keys) {
    if (T >= s) { z = interpolate(T, [s, e], [z0, z1], clamp); ox = x; oy = y; }
  }
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};

export const Shake: React.FC<any> = ({s, e, amp = 10, children}) => {
  const f = useCurrentFrame();
  const T = useT();
  const on = T >= s && T <= e;
  return <AbsoluteFill style={{transform: on ? `translate(${Math.sin(f * 3.1) * amp}px,${Math.cos(f * 2.7) * amp}px)` : undefined}}>{children}</AbsoluteFill>;
};

// পপ-আপ র‍্যাপার
export const Pop: React.FC<any> = ({s, e = 1e9, children, style, from = 0.6}) => {
  const T = useT();
  const p = useIn(s);
  if (T < s || T > e) return null;
  const out = interpolate(T, [e - 0.25, e], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', opacity: Math.min(1, p * 1.5) * out, transform: `scale(${from + (1 - from) * p})`, ...style}}>{children}</div>
  );
};

export const Card: React.FC<any> = ({s, e, x, y, w, color = '#FFF3D6', children}) => (
  <Pop s={s} e={e} style={{left: x, top: y, width: w}}>
    <div style={{background: color, border: '5px solid #222', borderRadius: 44, padding: '30px 36px', boxShadow: '0 14px 0 rgba(0,0,0,0.35)'}}>{children}</div>
  </Pop>
);

export const Row: React.FC<any> = ({s, e, x = 90, y, w = 900, icon, title, sub, color, hands}) => (
  <Card s={s} e={e} x={x} y={y} w={w} color={color}>
    <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
      <Icon k={icon} size={150} hands={hands} />
      <div>
        <div style={{fontSize: 70, fontWeight: 700, color: '#222', lineHeight: 1.2}}>{title}</div>
        {sub && <div style={{fontSize: 44, color: '#444', fontWeight: 600}}>{sub}</div>}
      </div>
    </div>
  </Card>
);

export const Arrow: React.FC<any> = ({s, e, y}) => (
  <Pop s={s} e={e} style={{left: 490, top: y}}>
    <svg width="100" height="76" viewBox="0 0 100 76"><path d="M30 0 H70 V30 H92 L50 74 L8 30 H30Z" fill="#FFD54A" stroke="#222" strokeWidth="4" strokeLinejoin="round" /></svg>
  </Pop>
);

export const Pill: React.FC<any> = ({s, e, text, color = '#FFD54A', top = 130}) => (
  <Pop s={s} e={e} style={{left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: color, border: '5px solid #222', borderRadius: 60, padding: '10px 44px', fontSize: 50, fontWeight: 700, color: '#222'}}>{text}</div>
  </Pop>
);

export const Badge: React.FC<any> = ({s, e, x, y, text, color = '#7BD389'}) => (
  <Pop s={s} e={e} style={{left: x, top: y}}>
    <div style={{transform: 'translateX(-50%)', background: color, border: '5px solid #222', borderRadius: 50, padding: '6px 34px', fontSize: 46, fontWeight: 700, color: '#222', whiteSpace: 'nowrap'}}>{text}</div>
  </Pop>
);

export const Stamp: React.FC<any> = ({s, e, x, y, text, color = '#D32F2F'}) => (
  <Pop s={s} e={e} from={1.8} style={{left: x, top: y}}>
    <div style={{transform: 'rotate(-6deg)', border: `8px solid ${color}`, color, borderRadius: 20, padding: '8px 40px', fontSize: 80, fontWeight: 700, background: 'rgba(255,255,255,0.85)'}}>{text}</div>
  </Pop>
);

export const Bubble: React.FC<any> = ({b, x, y, w, tail = 100, color = '#fff'}) => {
  const T = useT();
  const p = useIn(b.s, 13);
  if (T < b.s || T > b.e) return null;
  const out = interpolate(T, [b.e - 0.2, b.e], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: 'translateY(-100%)'}}>
      <div style={{position: 'relative', transformOrigin: `${tail}px 100%`, transform: `scale(${0.5 + 0.5 * p})`, opacity: Math.min(1, p * 1.6) * out}}>
        <div style={{background: color, border: '5px solid #222', borderRadius: 44, padding: '28px 34px', fontSize: 56, fontWeight: 700, lineHeight: 1.35, color: '#222', textAlign: 'center'}}>{b.t}</div>
        <div style={{position: 'absolute', left: tail - 22, bottom: -24, width: 44, height: 44, background: color, borderRight: '5px solid #222', borderBottom: '5px solid #222', transform: 'rotate(45deg)'}} />
      </div>
    </div>
  );
};

export const Thought: React.FC<any> = ({s, e, x, y, children}) => (
  <Pop s={s} e={e} style={{left: x, top: y}}>
    <div style={{width: 280, height: 210, background: '#fff', border: '5px solid #222', borderRadius: 120, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
    <div style={{position: 'absolute', left: -20, top: 200, width: 40, height: 40, borderRadius: 20, background: '#fff', border: '5px solid #222'}} />
    <div style={{position: 'absolute', left: -52, top: 252, width: 24, height: 24, borderRadius: 12, background: '#fff', border: '5px solid #222'}} />
  </Pop>
);

export const Bar: React.FC<any> = ({s, e, x, y, w, from, to, color = '#3DBE6B', label}) => {
  const T = useT();
  const v = interpolate(T, [from, to], [0, 1], clamp);
  return (
    <Pop s={s} e={e} style={{left: x, top: y, width: w}}>
      {label && <div style={{fontSize: 44, fontWeight: 700, color: '#fff', marginBottom: 10}}>{label}</div>}
      <div style={{height: 50, background: '#fff', border: '5px solid #222', borderRadius: 30, overflow: 'hidden'}}>
        <div style={{width: `${v * 100}%`, height: '100%', background: color}} />
      </div>
    </Pop>
  );
};

export const Float: React.FC<any> = ({s, e, x, y, children, amp = 18}) => {
  const f = useCurrentFrame();
  return <Pop s={s} e={e} style={{left: x, top: y + Math.sin(f / 10 + x) * amp}}>{children}</Pop>;
};

export const Icon: React.FC<any> = ({k, size = 120, hands = [0, 0]}) => {
  const o: any = {stroke: '#222', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round'};
  const r = (a: number, l: number) => [50 + l * Math.sin((a * Math.PI) / 180), 50 - l * Math.cos((a * Math.PI) / 180)];
  let g: any = null;
  switch (k) {
    case 'envelope': g = <><rect x="8" y="24" width="84" height="56" rx="6" fill="#fff" {...o} /><path d="M8 28 L50 58 L92 28" fill="none" {...o} /></>; break;
    case 'coin': g = <><circle cx="50" cy="50" r="40" fill="#F4C430" {...o} /><circle cx="50" cy="50" r="28" fill="none" {...o} /><text x="50" y="64" textAnchor="middle" fontSize="40" fontWeight="700" fill="#222" fontFamily={fontFamily}>৳</text></>; break;
    case 'clock': { const h = r(hands[0], 22), m = r(hands[1], 32); g = <><circle cx="50" cy="50" r="42" fill="#fff" {...o} /><line x1="50" y1="50" x2={h[0]} y2={h[1]} {...o} strokeWidth="7" /><line x1="50" y1="50" x2={m[0]} y2={m[1]} {...o} strokeWidth="5" /><circle cx="50" cy="50" r="4" fill="#222" /></>; break; }
    case 'calendar': g = <><rect x="10" y="18" width="80" height="72" rx="8" fill="#fff" {...o} /><rect x="10" y="18" width="80" height="22" rx="8" fill="#E53935" {...o} /><line x1="30" y1="8" x2="30" y2="26" {...o} strokeWidth="6" /><line x1="70" y1="8" x2="70" y2="26" {...o} strokeWidth="6" /></>; break;
    case 'check': g = <><circle cx="50" cy="50" r="40" fill="#3DBE6B" {...o} /><path d="M30 52 L45 67 L72 36" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /></>; break;
    case 'cross': g = <><circle cx="50" cy="50" r="40" fill="#E53935" {...o} /><path d="M33 33 L67 67 M67 33 L33 67" stroke="#fff" strokeWidth="10" strokeLinecap="round" /></>; break;
    case 'heart': g = <path d="M50 86 C8 55 14 18 38 18 C46 18 50 26 50 32 C50 26 54 18 62 18 C86 18 92 55 50 86Z" fill="#F0556A" {...o} />; break;
    case 'note': g = <><ellipse cx="34" cy="76" rx="16" ry="12" fill="#222" /><path d="M48 74 L48 18 Q72 22 78 46" fill="none" stroke="#222" strokeWidth="8" strokeLinecap="round" /></>; break;
    case 'bus': g = <><rect x="6" y="22" width="88" height="52" rx="10" fill="#F4B400" {...o} /><rect x="14" y="30" width="20" height="18" fill="#BEE5F7" {...o} /><rect x="40" y="30" width="20" height="18" fill="#BEE5F7" {...o} /><rect x="66" y="30" width="20" height="18" fill="#BEE5F7" {...o} /><circle cx="28" cy="76" r="10" fill="#333" {...o} /><circle cx="72" cy="76" r="10" fill="#333" {...o} /></>; break;
    case 'bulb': g = <><circle cx="50" cy="40" r="28" fill="#FFE066" {...o} /><rect x="38" y="66" width="24" height="16" rx="4" fill="#bbb" {...o} /><path d="M50 4 V-2 M12 14 L6 8 M88 14 L94 8" stroke="#222" strokeWidth="5" strokeLinecap="round" /></>; break;
    case 'book': g = <><rect x="12" y="20" width="76" height="62" rx="6" fill="#4F86F7" {...o} /><rect x="22" y="30" width="56" height="42" rx="3" fill="#fff" {...o} /><line x1="30" y1="46" x2="70" y2="46" {...o} /><line x1="30" y1="58" x2="62" y2="58" {...o} /></>; break;
    case 'house': g = <><path d="M6 46 L50 8 L94 46 Z" fill="#E57373" {...o} /><rect x="16" y="46" width="68" height="44" fill="#FFE0B2" {...o} /><rect x="42" y="62" width="18" height="28" fill="#8D6E63" {...o} /></>; break;
    case 'bowl': g = <><circle cx="34" cy="38" r="7" fill="#FFF3C4" {...o} /><circle cx="52" cy="32" r="7" fill="#FFF3C4" {...o} /><circle cx="68" cy="40" r="7" fill="#FFF3C4" {...o} /><path d="M10 46 Q50 104 90 46 Z" fill="#fff" {...o} /></>; break;
  }
  return <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>{g}</svg>;
};

// নিচের ভাসমান ক্যাপশন
export const Captions: React.FC = () => {
  const T = useT();
  const c = CAPS.find(([s, e]) => T >= s && T < e);
  if (!c) return null;
  if (HIDE.some(([a, b]) => T >= a - 0.05 && T < b)) return null;
  const p = spring({frame: (T - c[0]) * FPS, fps: FPS, config: {damping: 14}});
  const parts = c[2].split('**');
  return (
    <div style={{position: 'absolute', left: 30, right: 30, bottom: 200, display: 'flex', justifyContent: 'center', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px)`}}>
      <div style={{background: 'rgba(15,15,30,0.62)', borderRadius: 40, padding: '16px 36px', fontSize: 62, fontWeight: 700, color: '#fff', textAlign: 'center', lineHeight: 1.3}}>
        {parts.map((t, i) => <span key={i} style={{color: i % 2 ? '#FFD54A' : '#fff'}}>{t}</span>)}
      </div>
    </div>
  );
};
