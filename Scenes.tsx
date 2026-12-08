import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {B} from './data';
import {Arrow, Badge, Bar, Bubble, Cam, Card, Fade, Float, Icon, Pill, Pop, Row, Shake, Stamp, Thought, pick, useT, fontFamily} from './ui';
import {Char, Harmonium} from './Char';
import {HomeBG, MotionBG, ShopBG, VerandaBG, YardBG} from './Bg';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as any;
const lerp = (T: number, a: number, b: number, x0: number, x1: number) => interpolate(T, [a, b], [x0, x1], cl);
const Big: React.FC<any> = ({children, size = 72, color = '#222'}) => <div style={{fontSize: size, fontWeight: 700, color, lineHeight: 1.25, textAlign: 'center'}}>{children}</div>;

// ---------- দৃশ্য ১ : ঘর, বাবা ও চিঠি ----------
export const S1 = () => {
  const T = useT();
  return (
    <AbsoluteFill>
      <Cam keys={[[17.76, 21.5, 1, 1.9, 960, 1380]]}>
        <HomeBG />
        <Harmonium x={960} y={1500} s={0.5} cloth={1} open={0} />
        <Char who="baba" x={210} y={1500} mood={pick(T, [[0, 'angry'], [3.4, 'neutral']])} talk={[[0.54, 3.2]]} prop="khata" pose="hold" />
        <Char who="arif_home" x={690} y={1500} off={2} mood={pick(T, [[0, 'neutral'], [14.18, 'sad']])} />
        <Pop s={9.6} e={21.4} style={{left: 460, top: 1240}}><Icon k="envelope" size={170} /></Pop>
        <Bubble b={B.baba1} x={30} y={700} w={620} tail={200} />
      </Cam>
      <Pill s={0.3} e={4} text="আরিফের ঘর" />
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ২ক : গানের আরিফ ----------
export const S2a = () => (
  <AbsoluteFill>
    <YardBG />
    <Badge s={21.8} e={26} x={430} y={760} text="আরিফ · ২৩" />
    <Pill s={23.6} e={27} text="মফস্বল শহর" />
    <Char who="arif_home" x={430} y={1540} s={2.2} sit pose="play" mood="happy" talk={[[29.2, 37.5]]} />
    <Pop s={27.52} style={{left: 0, top: 0}}><span /></Pop>
    <Harmonium x={430} y={1650} s={0.9} open={1} cloth={0} />
    <Float s={29.6} x={640} y={900}><Icon k="note" size={120} /></Float>
    <Float s={30.8} x={220} y={980}><Icon k="note" size={100} /></Float>
    <Float s={32.2} x={700} y={1150}><Icon k="note" size={110} /></Float>
    <Fade s={34.04}><Char who="extra1" x={820} y={1500} s={1.8} mood="happy" off={3} pose="stand" /><Char who="extra2" x={980} y={1500} s={1.8} mood="happy" off={5} pose="wave" /></Fade>
  </AbsoluteFill>
);

// ---------- দৃশ্য ২খ : কিস্তি ----------
export const S2b = () => {
  const T = useT();
  const ax = lerp(T, 46.18, 47.2, 1250, 780);
  return (
    <AbsoluteFill>
      <MotionBG />
      <Card s={38.2} e={43.4} x={90} y={420} w={900} color="#FFF3D6">
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{width: 230, height: 230, background: '#fff', border: '5px solid #222', borderRadius: 24, overflow: 'hidden', textAlign: 'center'}}>
            <div style={{background: '#E53935', height: 60}} />
            <div style={{fontSize: 130, fontWeight: 700, color: '#222', lineHeight: 1.1}}>১০</div>
          </div>
          <div style={{fontSize: 74, fontWeight: 700, color: '#222', lineHeight: 1.2}}>প্রতি মাসের<br />১০ তারিখ</div>
        </div>
      </Card>
      <Arrow s={40.6} e={43.4} y={760} />
      <Row s={41.3} e={43.4} y={900} icon="coin" title="সমিতির কিস্তি" sub="বোনের বিয়ের ঋণ" color="#DFF5E3" />
      <Fade s={43.4}>
        <YardBG />
        <Char who="baba" x={300} y={1500} mood="think" prop="khata" pose="hold" off={1} />
        <Char who="arif_home" x={ax} y={1500} mood="sad" walk={T > 46.18 && T < 47.2} off={4} />
      </Fade>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৩ : রাত, মা ও আরিফ ----------
export const S3 = () => {
  const T = useT();
  return (
    <AbsoluteFill>
      <Cam keys={[[48.78, 68.08, 1, 1.08, 540, 1000]]}>
        <HomeBG night={0.55} />
        <Harmonium x={560} y={1500} s={0.6} open={lerp(T, 51.54, 52.8, 1, 0)} cloth={lerp(T, 54.0, 55.2, 0, 1)} />
        <Char who="arif_home" x={300} y={1500} off={1} mood={pick(T, [[48.78, 'neutral'], [64.5, 'think']])} talk={[[64.5, 67.9]]} />
        <Char who="ma" x={830} y={1500} off={3} mood="happy" prop="cup" pose="hold" talk={[[60.56, 64.1]]} />
        <Bubble b={B.ma1} x={450} y={700} w={570} tail={380} />
        <Bubble b={B.arif1} x={30} y={700} w={560} tail={270} />
      </Cam>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৪ক : বদলি ও সময় ----------
export const S4a = () => (
  <AbsoluteFill>
    <MotionBG />
    <Row s={68.4} y={330} icon="calendar" title="৬ মাস" sub="পুরো হওয়ার আগেই" color="#FFF3D6" />
    <Arrow s={69.3} y={562} />
    <Row s={69.9} y={650} icon="bus" title="বদলি" sub="দুই ঘণ্টা দূরের শাখা" color="#FFE9A8" />
    <Arrow s={71.9} y={882} />
    <Row s={72.6} y={970} icon="clock" hands={[180, 0]} title="ভোর ৬টা" sub="বাস ধরা" color="#DDEBFF" />
    <Arrow s={74.4} y={1202} />
    <Row s={75.0} y={1290} icon="clock" hands={[270, 0]} title="রাত ৯টা" sub="বাড়ি ফেরা" color="#E6DDFF" />
  </AbsoluteFill>
);

// ---------- দৃশ্য ৪খ : ঋণ শোধ, নতুন দাবি ----------
export const S4b = () => {
  const T = useT();
  return (
    <AbsoluteFill>
      <MotionBG />
      <Card s={77.0} e={82.3} x={90} y={300} w={900} color="#FFF3D6">
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Icon k="calendar" size={150} />
          <div><Big size={76}>১৪ মাস</Big></div>
          <div style={{marginLeft: 'auto'}}><Pop s={78.6} from={0.2} style={{position: 'relative'}}><Icon k="check" size={150} /></Pop></div>
        </div>
      </Card>
      <Bar s={77.6} e={82.3} x={90} y={640} w={900} from={77.8} to={79.8} label="ঋণ" />
      <Card s={82.4} e={90.0} x={90} y={300} w={900} color="#FFE0E0"><Big size={68}>বাবার নতুন কথা</Big></Card>
      <Row s={84.4} y={560} icon="book" title="কলেজের ভর্তি" sub="ছোট বোনের" color="#DDEBFF" />
      <Row s={87.8} y={830} icon="house" title="ছাদের ঢালাই" sub="পরের মাসে" color="#FFE9A8" />
      <Char who="arif_office" x={400} y={1700} s={1.9} off={2} mood={pick(T, [[76.6, 'neutral'], [79.3, 'happy'], [82.3, 'sad']])} />
      <Thought s={80.4} e={82.3} x={560} y={1000}><Icon k="bulb" size={130} /></Thought>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৪গ : খাটের নিচে ধুলো ----------
export const S4c = () => {
  const T = useT();
  const hx = lerp(T, 90.5, 92.6, 1250, 540);
  const dust = lerp(T, 93, 96.7, 0, 1);
  return (
    <AbsoluteFill>
      <Cam keys={[[92.74, 96.74, 1, 1.7, 540, 1400]]}>
        <HomeBG night={0.45} />
        <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
          <rect x="120" y="1230" width="830" height="270" fill="#1A1208" opacity="0.75" />
        </svg>
        <Harmonium x={hx} y={1500} s={0.6} cloth={1} dust={dust} />
        <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
          <rect x="60" y="1150" width="960" height="60" rx="10" fill="#5B7DB1" stroke="#222" strokeWidth="4" />
          <rect x="60" y="1090" width="960" height="70" rx="20" fill="#7A9FD1" stroke="#222" strokeWidth="4" />
          <rect x="90" y="1210" width="34" height="290" fill="#6B4423" stroke="#222" strokeWidth="4" />
          <rect x="950" y="1210" width="34" height="290" fill="#6B4423" stroke="#222" strokeWidth="4" />
        </svg>
      </Cam>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৪ঘ : বেসুরো ----------
export const S4d = () => {
  const T = useT();
  const hx = lerp(T, 101.02, 103.24, 1300, 540);
  const open = T < 115.14 ? lerp(T, 103.4, 104.2, 0, 1) : lerp(T, 115.14, 116.2, 1, 0);
  const mood = pick(T, [[97.7, 'think'], [101, 'neutral'], [105.92, 'surprised'], [107.86, 'sad']]);
  const aShow = T > 100.5;
  return (
    <AbsoluteFill>
      <Cam keys={[[117.02, 120.5, 1, 1.6, 540, 1000]]}>
        <Shake s={105.92} e={107.86} amp={8}>
          <HomeBG night={lerp(T, 97.7, 121.58, 0, 0.35)} />
          <Char who="arif_home" x={540} y={1520} s={2.1} sit={aShow} off={2} mood={mood} pose={aShow ? 'play' : 'think'} tremble={T > 105.9 && T < 107.9 ? 3 : 0} />
          {aShow && <Harmonium x={hx} y={1640} s={0.9} open={open} cloth={0} wrong={T > 112 && T < 115} />}
          <Float s={104.6} e={110} x={280} y={1080}><Icon k="note" size={110} /></Float>
          <Float s={105.6} e={110} x={760} y={1000}><Icon k="note" size={100} /></Float>
          {[0, 1, 2].map((i) => <Float key={i} s={107.9 + i * 0.5} e={111.9} x={250 + i * 40} y={1300 - i * 60} amp={10}><div style={{width: 70, height: 70, borderRadius: 40, background: 'rgba(255,255,255,0.8)', border: '4px solid #222'}} /></Float>)}
        </Shake>
      </Cam>
      <Pop s={117.5} style={{right: 60, top: 150}}><Icon k="clock" size={190} hands={[(T - 117) * 12, (T - 117) * 150]} /></Pop>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৫ক : বাজারে, রহিমের দোকানে ----------
export const S5a = () => {
  const T = useT();
  const ax = lerp(T, 121.58, 128.4, -140, 560);
  return (
    <AbsoluteFill>
      <YardBG />
      {T < 128.62 && (
        <>
          <Char who="arif_home" x={ax} y={1500} walk={T < 128.4} off={1} mood="neutral" />
          <Harmonium x={ax + 20} y={1030} s={0.42} rot={-8} cloth={0} />
        </>
      )}
      <Fade s={128.62}>
        <ShopBG />
        <Harmonium x={540} y={1300} s={0.55} open={1} cloth={0} />
        <Char who="arif_home" x={300} y={1500} off={1} mood="think" />
        <Char who="rahim" x={760} y={1500} off={4} mood={pick(T, [[128.62, 'neutral'], [131.82, 'think']])} />
        <Badge s={128.8} e={133} x={760} y={640} text="মিস্ত্রি কাকা রহিম" color="#FFD54A" />
      </Fade>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৫খ : রহিমের কথা ----------
export const S5b = () => (
  <AbsoluteFill>
    <Cam keys={[[134.44, 145.78, 1, 1.07, 540, 1000]]}>
      <ShopBG />
      <Harmonium x={540} y={1300} s={0.55} open={1} cloth={0} />
      <Char who="arif_home" x={300} y={1500} off={1} mood="think" talk={[[140.42, 143.04]]} />
      <Char who="rahim" x={760} y={1500} off={4} mood="neutral" talk={[[134.44, 140.42], [143.04, 145.78]]} />
      <Bubble b={B.rahim1} x={330} y={700} w={700} tail={430} />
      <Bubble b={B.arif2} x={30} y={700} w={520} tail={270} />
      <Bubble b={B.rahim2} x={420} y={700} w={600} tail={340} />
    </Cam>
  </AbsoluteFill>
);

// ---------- দৃশ্য ৫গ : মেরামত ও দশ মিনিট ----------
export const S5c = () => (
  <AbsoluteFill>
    <MotionBG />
    <Row s={146.1} y={380} icon="coin" title="৬০০ টাকা" sub="মেরামত হলো" color="#DFF5E3" />
    <Arrow s={147.6} y={640} />
    <Row s={148.2} y={740} icon="clock" hands={[300, 60]} title="রোজ ১০ মিনিট" sub="ঘুমানোর আগে" color="#DDEBFF" />
    <Bar s={149.0} x={90} y={1080} w={900} from={149.2} to={150.4} label="প্রথম রাত" color="#FFD54A" />
    <Bar s={150.6} x={90} y={1230} w={900} from={150.8} to={152.2} label="তারপর আবার" color="#FFD54A" />
    <Float s={149.6} x={880} y={1500}><Icon k="note" size={110} /></Float>
  </AbsoluteFill>
);

// ---------- দৃশ্য ৫ঘ : বারান্দায় শিশুরা ----------
export const S5d = () => {
  const T = useT();
  const sit = T >= 160.06;
  const bx = lerp(T, 163.94, 165.4, -180, 130);
  const mx = lerp(T, 171.34, 172.6, -200, 320);
  return (
    <AbsoluteFill>
      <VerandaBG />
      <Fade s={154.82}>
        <Char who="kid1" x={720} y={1580} s={1.35} off={1} mood="happy" sit={sit} />
        <Char who="kid2" x={850} y={1580} s={1.35} off={2} mood="happy" sit={sit} />
        <Char who="kid3" x={980} y={1580} s={1.35} off={3} mood="happy" sit={sit} />
      </Fade>
      <Char who="arif_home" x={520} y={1580} s={1.9} sit={T >= 158} off={4} mood="happy" pose={T >= 158 ? 'play' : 'stand'} />
      {T >= 160.06 && <Harmonium x={640} y={1640} s={0.5} open={1} cloth={0} />}
      <Float s={162} e={175} x={560} y={1000}><Icon k="note" size={100} /></Float>
      <Float s={163} e={175} x={760} y={1060}><Icon k="note" size={90} /></Float>
      {T >= 163.94 && <Char who="baba" x={bx} y={1560} s={2.0} off={5} walk={T < 165.4} mood={pick(T, [[163.94, 'neutral'], [168, 'happy']])} pose={T > 169.04 && T < 170.7 ? 'point' : 'stand'} />}
      <Pop s={167.42} style={{left: 190, top: 1440}}>
        <svg width="130" height="130" viewBox="0 0 130 130"><rect x="10" y="20" width="110" height="30" rx="12" fill="#C98E4B" stroke="#222" strokeWidth="4" /><rect x="22" y="50" width="16" height="70" fill="#8A5A2E" stroke="#222" strokeWidth="4" /><rect x="92" y="50" width="16" height="70" fill="#8A5A2E" stroke="#222" strokeWidth="4" /></svg>
      </Pop>
      {T >= 171.34 && <Char who="ma" x={mx} y={1560} s={1.9} off={6} walk={T < 172.6} mood="happy" prop="cup" pose="hold" />}
      <Pop s={173.3} style={{left: 790, top: 1380}}><Icon k="bowl" size={160} /></Pop>
      <Float s={173.8} x={700} y={1180}><Icon k="heart" size={90} /></Float>
      <Float s={174.2} x={900} y={1220}><Icon k="heart" size={70} /></Float>
    </AbsoluteFill>
  );
};

// ---------- দৃশ্য ৬ : শিক্ষা ----------
export const S6 = () => {
  const T = useT();
  return (
    <AbsoluteFill>
      <MotionBG />
      <Card s={175.3} e={178.8} x={90} y={640} w={900} color="#FFF3D6">
        <div style={{display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 14}}><Icon k="coin" size={140} /><Icon k="heart" size={140} /></div>
        <Big size={76}>টাকা কিন্তু আরিফের স্বপ্নকে হারায়নি</Big>
      </Card>
      <Row s={179.0} e={185.8} y={420} icon="coin" title="টাকা" sub="স্বপ্ন হারায়নি" color="#DFF5E3" />
      <Pop s={179.6} e={185.8} style={{left: 820, top: 440}}><Icon k="check" size={130} /></Pop>
      <Row s={181.4} e={185.8} y={800} icon="calendar" title="“ছয় মাস পরে”" sub="ধুলো জমতে দিয়েছিল" color="#FFE0E0" />
      <Pop s={182} e={185.8} style={{left: 820, top: 820}}><Icon k="cross" size={130} /></Pop>
      <Card s={183.9} e={185.8} x={90} y={1180} w={900} color="#FFF3D6"><Big size={60}>নিজের মুখেই বলা কথা</Big></Card>
      <Row s={186.0} e={189.6} y={480} icon="check" title="চাকরি চলুক" color="#DDEBFF" />
      <Row s={186.9} e={189.6} y={760} icon="check" title="ঋণ শোধ হোক" color="#DFF5E3" />
      <Row s={188.5} e={189.6} y={1040} icon="check" title="দায়িত্ব থাকুক" color="#FFE9A8" />
      <Card s={189.8} x={90} y={300} w={900} color="#DDEBFF">
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
          <Icon k="clock" size={200} hands={[T * 6, T * 72]} />
          <Big size={80}>দিনে ১০ মিনিট</Big>
        </div>
      </Card>
      <Pop s={192.0} x={0} style={{left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 10}}>
        <Icon k="house" size={300} />
        <Float s={192.0} x={0} y={0}><span /></Float>
      </Pop>
      <Float s={192.4} x={470} y={780}><Icon k="heart" size={110} /></Float>
      <Float s={192.6} x={300} y={860}><Icon k="note" size={100} /></Float>
      <Float s={192.8} x={680} y={880}><Icon k="note" size={100} /></Float>
      <Card s={193.3} x={90} y={1250} w={900} color="#FFD54A"><Big size={66}>তুমি কি আজ স্বপ্নকে ১০ মিনিট দিয়েছ?</Big></Card>
    </AbsoluteFill>
  );
};
