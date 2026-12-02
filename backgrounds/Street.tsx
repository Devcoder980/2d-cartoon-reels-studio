import React from 'react';

interface BackgroundProps {
  frame: number;
  fps: number;
}

const INK = '#1E1B2E';

export const Street: React.FC<BackgroundProps> = ({ frame }) => {
  const cloudDrift = (frame * 0.9) % 1300;
  const treeSway = Math.sin(frame * 0.05) * 3;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id="street-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x={-100} y={-100} width={1280} height={1500} fill="url(#street-sky)" />

      {/* Warm Sun */}
      <circle cx={860} cy={260} r={95} fill="#FDE047" opacity={0.9} />
      <circle cx={860} cy={260} r={130} fill="#FEF08A" opacity={0.35} />

      {/* Drifting Clouds */}
      <g transform={`translate(${-200 + cloudDrift}, 220)`} fill="#FFFFFF" opacity={0.92}>
        <ellipse cx={120} cy={50} rx={95} ry={40} />
        <ellipse cx={185} cy={35} rx={70} ry={45} />
        <ellipse cx={60} cy={55} rx={65} ry={32} />
      </g>
      <g transform={`translate(${1100 - cloudDrift * 0.7}, 390)`} fill="#FFFFFF" opacity={0.85}>
        <ellipse cx={100} cy={45} rx={85} ry={34} />
        <ellipse cx={155} cy={32} rx={62} ry={36} />
      </g>

      {/* Colorful Street Buildings */}
      <g transform="translate(-20, 620)">
        <rect x={0} y={140} width={280} height={630} fill="#FDBA74" stroke={INK} strokeWidth={5} />
        <rect x={0} y={120} width={280} height={34} fill="#EA580C" stroke={INK} strokeWidth={5} />
        <rect x={40} y={210} width={75} height={95} rx={8} fill="#E0F2FE" stroke={INK} strokeWidth={4} />
        <rect x={155} y={210} width={75} height={95} rx={8} fill="#E0F2FE" stroke={INK} strokeWidth={4} />
        <rect x={40} y={365} width={75} height={95} rx={8} fill="#E0F2FE" stroke={INK} strokeWidth={4} />
        <rect x={155} y={365} width={75} height={95} rx={8} fill="#E0F2FE" stroke={INK} strokeWidth={4} />
        {/* Cafe Awning */}
        <polygon points="-10,520 290,520 310,590 -10,590" fill="#E11D48" stroke={INK} strokeWidth={5} />

        <rect x={280} y={210} width={310} height={560} fill="#A5F3FC" stroke={INK} strokeWidth={5} />
        <rect x={280} y={190} width={310} height={34} fill="#0284C7" stroke={INK} strokeWidth={5} />
        <rect x={330} y={270} width={85} height={110} rx={8} fill="#FEF9C3" stroke={INK} strokeWidth={4} />
        <rect x={455} y={270} width={85} height={110} rx={8} fill="#FEF9C3" stroke={INK} strokeWidth={4} />

        <rect x={760} y={160} width={350} height={610} fill="#FDE68A" stroke={INK} strokeWidth={5} />
        <rect x={760} y={140} width={350} height={34} fill="#D97706" stroke={INK} strokeWidth={5} />
        <rect x={810} y={230} width={90} height={105} rx={8} fill="#E0F2FE" stroke={INK} strokeWidth={4} />
        <rect x={945} y={230} width={90} height={105} rx={8} fill="#E0F2FE" stroke={INK} strokeWidth={4} />
      </g>

      {/* Lush Street Trees */}
      <g transform={`translate(625, 860) rotate(${treeSway}, 85, 500)`}>
        <rect x={68} y={270} width={34} height={240} rx={10} fill="#78350F" stroke={INK} strokeWidth={5} />
        <circle cx={85} cy={220} r={115} fill="#22C55E" stroke={INK} strokeWidth={5} />
        <circle cx={25} cy={250} r={75} fill="#16A34A" stroke={INK} strokeWidth={5} />
        <circle cx={145} cy={250} r={75} fill="#16A34A" stroke={INK} strokeWidth={5} />
      </g>

      {/* Street Lamp */}
      <g transform="translate(150, 740)">
        <rect x={0} y={120} width={18} height={540} fill="#334155" stroke={INK} strokeWidth={4} />
        <path d="M 9 120 Q 9 65 75 65" fill="none" stroke="#334155" strokeWidth={14} strokeLinecap="round" />
        <ellipse cx={82} cy={78} rx={26} ry={16} fill="#FEF08A" stroke={INK} strokeWidth={4} />
      </g>

      {/* Sidewalk & Road */}
      <rect x={-100} y={1380} width={1280} height={240} fill="#CBD5E1" stroke={INK} strokeWidth={5} />
      {[0, 180, 360, 540, 720, 900].map((x) => (
        <line key={x} x1={x} y1={1380} x2={x - 60} y2={1620} stroke="#94A3B8" strokeWidth={4} />
      ))}
      <rect x={-100} y={1620} width={1280} height={400} fill="#334155" stroke={INK} strokeWidth={5} />
      {/* Dashed Road Centerline */}
      {[40, 260, 480, 700, 920].map((x) => (
        <rect key={x} x={x} y={1790} width={130} height={22} rx={8} fill="#FACC15" />
      ))}
    </svg>
  );
};
