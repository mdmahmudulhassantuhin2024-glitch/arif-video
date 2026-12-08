import React from 'react';
import {Layer, fontFamily} from './ui';

const O: any = {stroke: '#222', strokeWidth: 4, strokeLinejoin: 'round'};

export const HomeBG: React.FC<any> = ({night = 0}) => (
  <Layer>
    <rect width="1080" height="1920" fill="#F2E2C0" />
    <rect y="1500" width="1080" height="420" fill="#B98A5C" />
    <rect y="1488" width="1080" height="14" fill="#8C6239" />
    <rect x="680" y="300" width="300" height="400" fill={night > 0.3 ? '#1A2352' : '#BEE5F7'} {...O} />
    <path d="M830 300 V700 M680 500 H980" stroke="#222" strokeWidth="6" />
    {night > 0.3 && <circle cx="760" cy="390" r="34" fill="#FFF3B0" />}
    <rect x="60" y="440" width="440" height="22" fill="#8C6239" {...O} />
    <rect x="90" y="360" width="40" height="80" fill="#C0392B" {...O} /><rect x="136" y="380" width="36" height="60" fill="#2E86C1" {...O} /><rect x="180" y="350" width="44" height="90" fill="#27AE60" {...O} />
    <rect x="320" y="340" width="120" height="100" fill="#FFF8E1" {...O} />
    <rect x="420" y="1380" width="260" height="26" fill="#8A5A2E" {...O} />
    <rect x="440" y="1406" width="24" height="94" fill="#8A5A2E" {...O} /><rect x="636" y="1406" width="24" height="94" fill="#8A5A2E" {...O} />
    {night > 0 && <rect width="1080" height="1920" fill="#10163A" opacity={night} />}
    {night > 0.3 && <circle cx="540" cy="760" r="520" fill="#FFD27A" opacity={night * 0.22} />}
  </Layer>
);

export const YardBG: React.FC = () => (
  <Layer>
    <rect width="1080" height="1920" fill="#BDE7F7" />
    <circle cx="900" cy="260" r="90" fill="#FFE27A" {...O} />
    <rect y="1380" width="1080" height="540" fill="#9CCB7B" />
    <rect y="1560" width="1080" height="200" fill="#D9C79A" />
    <rect x="-10" y="760" width="430" height="620" fill="#E8B28F" {...O} />
    <path d="M-30 760 L215 600 L450 760 Z" fill="#B5543F" {...O} />
    <rect x="150" y="1140" width="130" height="240" fill="#7A4B22" {...O} /><rect x="40" y="900" width="100" height="110" fill="#BEE5F7" {...O} />
    <rect x="620" y="960" width="480" height="420" fill="#F0D58A" {...O} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={620 + i * 80} y="960" width="80" height="90" fill={i % 2 ? '#fff' : '#E53935'} {...O} />)}
    <rect x="700" y="1120" width="300" height="260" fill="#8A6A3D" {...O} />
    <rect x="500" y="1100" width="30" height="280" fill="#7A4B22" {...O} /><circle cx="515" cy="1060" r="110" fill="#5FAE5A" {...O} />
  </Layer>
);

export const ShopBG: React.FC = () => (
  <Layer>
    <rect width="1080" height="1920" fill="#D8C19A" />
    <rect y="1500" width="1080" height="420" fill="#A6784A" />
    <rect x="200" y="170" width="680" height="130" rx="12" fill="#7A4B22" {...O} />
    <text x="540" y="262" textAnchor="middle" fontSize="80" fontWeight="700" fill="#FFF3D6" fontFamily={fontFamily}>রহিমের দোকান</text>
    <rect x="60" y="560" width="960" height="20" fill="#6B4423" {...O} /><rect x="60" y="900" width="960" height="20" fill="#6B4423" {...O} />
    <ellipse cx="170" cy="500" rx="60" ry="55" fill="#C98E4B" {...O} /><ellipse cx="320" cy="510" rx="50" ry="45" fill="#B9773A" {...O} />
    <rect x="460" y="470" width="220" height="90" rx="10" fill="#8B5A2B" {...O} /><rect x="760" y="440" width="14" height="120" fill="#C9A66B" {...O} /><rect x="820" y="460" width="14" height="100" fill="#C9A66B" {...O} />
    <rect x="100" y="800" width="260" height="100" rx="10" fill="#8B5A2B" {...O} /><rect x="440" y="780" width="240" height="120" rx="10" fill="#7A4B22" {...O} /><ellipse cx="860" cy="840" rx="90" ry="58" fill="#C98E4B" {...O} />
    <rect x="-10" y="1300" width="1100" height="200" fill="#8A5A2E" {...O} /><rect x="-10" y="1286" width="1100" height="24" fill="#6B4423" {...O} />
  </Layer>
);

export const VerandaBG: React.FC = () => (
  <Layer>
    <rect width="1080" height="1920" fill="#F4E7CF" />
    <rect x="270" y="320" width="820" height="1000" fill="#BDE7F7" {...O} />
    <rect x="270" y="1000" width="820" height="320" fill="#9CCB7B" {...O} />
    <rect x="860" y="780" width="26" height="220" fill="#7A4B22" {...O} /><circle cx="873" cy="740" r="90" fill="#5FAE5A" {...O} />
    <rect x="-10" y="420" width="290" height="1080" fill="#3D2B1F" {...O} />
    <rect x="30" y="480" width="210" height="1020" fill="#7A5C3E" opacity="0.5" />
    <rect x="690" y="0" width="64" height="1500" fill="#E0CBA5" {...O} />
    <rect y="1500" width="1080" height="420" fill="#C9A57A" />
    <rect y="1490" width="1080" height="14" fill="#8C6239" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={300 + i * 100} y="1530" width="100" height="240" fill={['#E53935', '#FFD54A', '#26A69A'][i % 3]} stroke="#222" strokeWidth="3" />)}
  </Layer>
);

export const MotionBG: React.FC = () => (
  <Layer>
    <defs><radialGradient id="mg" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor="#2B3478" /><stop offset="100%" stopColor="#10132E" /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#mg)" />
  </Layer>
);
