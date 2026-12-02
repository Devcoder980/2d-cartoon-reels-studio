import React from 'react';

interface BackgroundProps {
  frame: number;
  fps: number;
}

const INK = '#1E1B2E';

export const Office: React.FC<BackgroundProps> = ({ frame }) => {
  const waveOffset = frame * 3;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id="office-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="70%" stopColor="#334155" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="office-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="monitor-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Wall & Floor */}
      <rect x={-100} y={-100} width={1280} height={1520} fill="url(#office-wall)" />
      <rect x={-100} y={1405} width={1280} height={620} fill="#64748B" />
      <line x1={-100} y1={1405} x2={1180} y2={1405} stroke={INK} strokeWidth={5} />

      {/* City Skyline Window */}
      <g transform="translate(60, 210)">
        <rect x={0} y={0} width={430} height={460} rx={16} fill="url(#office-sky)" stroke={INK} strokeWidth={7} />
        {/* Buildings */}
        <rect x={20} y={240} width={75} height={220} fill="#1E3A8A" />
        <rect x={110} y={175} width={90} height={285} fill="#1D4ED8" />
        <rect x={215} y={215} width={85} height={245} fill="#1E40AF" />
        <rect x={315} y={150} width={95} height={310} fill="#1E3A8A" />
        {/* Windows */}
        {[200, 240, 280, 320, 360].map((wy) => (
          <g key={wy} fill="#FDE047" opacity={0.75}>
            <rect x={130} y={wy} width={16} height={18} rx={2} />
            <rect x={162} y={wy} width={16} height={18} rx={2} />
            <rect x={335} y={wy - 20} width={18} height={18} rx={2} />
            <rect x={370} y={wy - 20} width={18} height={18} rx={2} />
          </g>
        ))}
        <line x1={215} y1={0} x2={215} y2={460} stroke="#0F172A" strokeWidth={10} />
        <rect x={0} y={0} width={430} height={460} rx={16} fill="none" stroke={INK} strokeWidth={7} />
      </g>

      {/* Bookshelf & Trophy */}
      <g transform="translate(570, 170)">
        <rect x={0} y={130} width={430} height={22} rx={6} fill="#92400E" stroke={INK} strokeWidth={4.5} />
        {/* Books */}
        <rect x={30} y={40} width={34} height={90} rx={4} fill="#EF4444" stroke={INK} strokeWidth={3.5} />
        <rect x={68} y={55} width={28} height={75} rx={4} fill="#F59E0B" stroke={INK} strokeWidth={3.5} />
        <rect x={100} y={32} width={38} height={98} rx={4} fill="#10B981" stroke={INK} strokeWidth={3.5} />
        <rect x={144} y={48} width={30} height={82} rx={4} fill="#3B82F6" stroke={INK} strokeWidth={3.5} />
        {/* Award Trophy */}
        <g transform="translate(275, 45)">
          <path d="M 10 0 L 60 0 L 52 46 Q 35 64 18 46 Z" fill="#FBBF24" stroke={INK} strokeWidth={4} />
          <rect x={29} y={54} width={12} height={22} fill="#D97706" stroke={INK} strokeWidth={3} />
          <rect x={15} y={72} width={40} height={14} rx={4} fill="#78350F" stroke={INK} strokeWidth={3.5} />
        </g>
        {/* Motivational Board */}
        <rect x={25} y={190} width={380} height={160} rx={14} fill="#F8FAFC" stroke={INK} strokeWidth={5} />
        <text x={215} y={258} textAnchor="middle" fill="#0F172A" fontSize={36} fontWeight="900" fontFamily="sans-serif">
          1M+ VIEWS
        </text>
        <text x={215} y={310} textAnchor="middle" fill="#10B981" fontSize={32} fontWeight="800" fontFamily="sans-serif">
          SVG + REMOTION
        </text>
      </g>

      {/* Studio Desk + Dual Monitor Setup */}
      <g transform="translate(90, 960)">
        {/* Monitor Glow */}
        <ellipse cx={450} cy={140} rx={340} ry={160} fill="url(#monitor-glow)" />

        {/* Left Monitor showing live audio waveform */}
        <g transform="translate(120, 40)">
          <rect x={140} y={195} width={28} height={70} fill="#475569" stroke={INK} strokeWidth={4} />
          <rect x={95} y={258} width={118} height={16} rx={6} fill="#334155" stroke={INK} strokeWidth={4} />
          <rect x={0} y={0} width={310} height={200} rx={14} fill="#0F172A" stroke={INK} strokeWidth={6} />
          <rect x={14} y={14} width={282} height={172} rx={8} fill="#1E293B" />
          {/* Animated equalizer bars */}
          {Array.from({ length: 12 }).map((_, i) => {
            const h = 24 + Math.abs(Math.sin((frame + i * 5) * 0.25)) * 72;
            return (
              <rect
                key={i}
                x={30 + i * 21}
                y={145 - h}
                width={13}
                height={h}
                rx={4}
                fill={i % 2 === 0 ? '#38BDF8' : '#FBBF24'}
              />
            );
          })}
        </g>

        {/* Right Monitor showing viral reel growth chart */}
        <g transform="translate(475, 25)">
          <rect x={145} y={210} width={28} height={70} fill="#475569" stroke={INK} strokeWidth={4} />
          <rect x={100} y={273} width={118} height={16} rx={6} fill="#334155" stroke={INK} strokeWidth={4} />
          <rect x={0} y={0} width={320} height={215} rx={14} fill="#0F172A" stroke={INK} strokeWidth={6} />
          <rect x={14} y={14} width={292} height={187} rx={8} fill="#1E293B" />
          {/* Rising Graph */}
          <path
            d={`M 35 165 Q 110 ${150 - Math.sin(waveOffset * 0.04) * 12}, 175 110 T 285 45`}
            fill="none"
            stroke="#4ADE80"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <circle cx={285} cy={45} r={10} fill="#FBBF24" />
        </g>

        {/* Desk Surface */}
        <rect x={0} y={300} width={900} height={42} rx={12} fill="#B45309" stroke={INK} strokeWidth={5} />
        <rect x={45} y={342} width={38} height={360} fill="#78350F" stroke={INK} strokeWidth={5} />
        <rect x={817} y={342} width={38} height={360} fill="#78350F" stroke={INK} strokeWidth={5} />
      </g>
    </svg>
  );
};
