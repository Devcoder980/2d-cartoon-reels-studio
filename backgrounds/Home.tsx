import React from 'react';

interface BackgroundProps {
  frame: number;
  fps: number;
}

const INK = '#2B233D';

export const Home: React.FC<BackgroundProps> = ({ frame, fps }) => {
  const clockAngle = (frame / fps) * 6;
  const steamRise = (frame * 1.3) % 45;
  const steamOpacity = 1 - steamRise / 45;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id="home-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF4E6" />
          <stop offset="65%" stopColor="#FDE2C8" />
          <stop offset="100%" stopColor="#F7CDA8" />
        </linearGradient>
        <linearGradient id="home-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C88D5B" />
          <stop offset="100%" stopColor="#9A6238" />
        </linearGradient>
        <linearGradient id="sunbeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#FFFBEB" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Wall & Baseboard */}
      <rect x={-100} y={-100} width={1280} height={1520} fill="url(#home-wall)" />
      {/* Subtle wallpaper stripes */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x={i * 95}
          y={0}
          width={42}
          height={1400}
          fill="#F5D0B0"
          opacity={0.22}
        />
      ))}
      <rect x={-100} y={1360} width={1280} height={45} fill="#E6B89C" stroke={INK} strokeWidth={4} />

      {/* Floor */}
      <rect x={-100} y={1405} width={1280} height={620} fill="url(#home-floor)" />
      <line x1={-100} y1={1405} x2={1180} y2={1405} stroke={INK} strokeWidth={5} />
      {/* Floor planks */}
      {[1490, 1590, 1710, 1840].map((y, idx) => (
        <line key={idx} x1={-100} y1={y} x2={1180} y2={y} stroke="#7C4D2B" strokeWidth={3} opacity={0.45} />
      ))}

      {/* Sunlit Window */}
      <g transform="translate(80, 220)">
        <rect x={0} y={0} width={380} height={480} rx={16} fill="#7DD3FC" stroke={INK} strokeWidth={6} />
        {/* Fluffy outside clouds */}
        <ellipse cx={120 + Math.sin(frame * 0.01) * 18} cy={130} rx={70} ry={28} fill="#FFFFFF" opacity={0.9} />
        <ellipse cx={260 - Math.sin(frame * 0.008) * 14} cy={210} rx={60} ry={24} fill="#FFFFFF" opacity={0.85} />
        {/* Distant treetops */}
        <ellipse cx={95} cy={450} rx={110} ry={65} fill="#4ADE80" />
        <ellipse cx={290} cy={455} rx={105} ry={60} fill="#22C55E" />
        {/* Window panes */}
        <line x1={190} y1={0} x2={190} y2={480} stroke="#FFFFFF" strokeWidth={12} />
        <line x1={0} y1={240} x2={380} y2={240} stroke="#FFFFFF" strokeWidth={12} />
        <rect x={0} y={0} width={380} height={480} rx={16} fill="none" stroke={INK} strokeWidth={7} />
        {/* Curtains */}
        <path d="M -25 -15 L 85 -15 Q 60 220 95 495 L -25 495 Z" fill="#E11D48" stroke={INK} strokeWidth={5} />
        <path d="M 305 -15 L 405 -15 L 405 495 L 295 495 Q 330 220 305 -15 Z" fill="#E11D48" stroke={INK} strokeWidth={5} />
        {/* Curtain rod */}
        <rect x={-45} y={-24} width={470} height={16} rx={8} fill="#78350F" stroke={INK} strokeWidth={4} />
      </g>

      {/* Sunbeam diagonal glow */}
      <polygon points="100,690 450,690 880,1540 200,1540" fill="url(#sunbeam)" />

      {/* Wall Clock */}
      <g transform="translate(830, 310)">
        <circle cx={0} cy={0} r={88} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <circle cx={0} cy={0} r={74} fill="#FEF9C3" stroke="#EAB308" strokeWidth={4} />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1={0}
            y1={-64}
            x2={0}
            y2={deg % 90 === 0 ? -52 : -58}
            stroke={INK}
            strokeWidth={deg % 90 === 0 ? 5 : 3}
            transform={`rotate(${deg})`}
          />
        ))}
        <line x1={0} y1={0} x2={0} y2={-36} stroke={INK} strokeWidth={6} strokeLinecap="round" transform="rotate(60)" />
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={-54}
          stroke="#EF4444"
          strokeWidth={4}
          strokeLinecap="round"
          transform={`rotate(${clockAngle})`}
        />
        <circle cx={0} cy={0} r={7} fill={INK} />
      </g>

      {/* Framed Picture */}
      <g transform="translate(555, 290)">
        <rect x={0} y={0} width={180} height={140} rx={10} fill="#B45309" stroke={INK} strokeWidth={5} />
        <rect x={16} y={16} width={148} height={108} fill="#DBEAFE" stroke={INK} strokeWidth={3} />
        <circle cx={65} cy={55} r={18} fill="#FBBF24" />
        <polygon points="16,124 72,68 122,124" fill="#10B981" />
        <polygon points="75,124 125,74 164,124" fill="#059669" />
      </g>

      {/* Potted Monstera Plant */}
      <g transform="translate(865, 920)">
        <ellipse cx={75} cy={140} rx={42} ry={95} fill="#15803D" stroke={INK} strokeWidth={4.5} transform="rotate(-22 75 140)" />
        <ellipse cx={125} cy={135} rx={40} ry={92} fill="#22C55E" stroke={INK} strokeWidth={4.5} transform="rotate(20 125 135)" />
        <ellipse cx={100} cy={110} rx={36} ry={90} fill="#16A34A" stroke={INK} strokeWidth={4.5} />
        <polygon points="48,210 152,210 136,340 64,340" fill="#EA580C" stroke={INK} strokeWidth={5} />
        <rect x={40} y={195} width={120} height={24} rx={8} fill="#FB923C" stroke={INK} strokeWidth={5} />
      </g>

      {/* Cozy Living Room Sofa */}
      <g transform="translate(110, 1020)">
        <rect x={25} y={40} width={690} height={220} rx={40} fill="#0F766E" stroke={INK} strokeWidth={6} />
        {/* Sofa Cushions */}
        <rect x={55} y={145} width={310} height={105} rx={22} fill="#14B8A6" stroke={INK} strokeWidth={5} />
        <rect x={375} y={145} width={310} height={105} rx={22} fill="#14B8A6" stroke={INK} strokeWidth={5} />
        {/* Throw pillows */}
        <rect x={75} y={95} width={95} height={85} rx={18} fill="#F59E0B" stroke={INK} strokeWidth={4.5} transform="rotate(-10 122 137)" />
        <rect x={570} y={95} width={95} height={85} rx={18} fill="#FB7185" stroke={INK} strokeWidth={4.5} transform="rotate(10 617 137)" />
        {/* Armrests */}
        <rect x={0} y={120} width={75} height={160} rx={28} fill="#0D9488" stroke={INK} strokeWidth={5} />
        <rect x={665} y={120} width={75} height={160} rx={28} fill="#0D9488" stroke={INK} strokeWidth={5} />
        {/* Sofa Base */}
        <rect x={15} y={245} width={710} height={60} rx={16} fill="#115E59" stroke={INK} strokeWidth={5} />
        <rect x={55} y={305} width={28} height={45} rx={6} fill="#78350F" stroke={INK} strokeWidth={4} />
        <rect x={655} y={305} width={28} height={45} rx={6} fill="#78350F" stroke={INK} strokeWidth={4} />
      </g>

      {/* Patterned Floor Rug */}
      <ellipse cx={540} cy={1660} rx={440} ry={130} fill="#FDE68A" stroke="#D97706" strokeWidth={8} />
      <ellipse cx={540} cy={1660} rx={360} ry={95} fill="#FCA5A5" opacity={0.55} />

      {/* Wooden Coffee Table with Chai Cup & Laptop */}
      <g transform="translate(275, 1465)">
        <rect x={20} y={60} width={22} height={100} rx={6} fill="#78350F" stroke={INK} strokeWidth={4} />
        <rect x={488} y={60} width={22} height={100} rx={6} fill="#78350F" stroke={INK} strokeWidth={4} />
        <rect x={0} y={35} width={530} height={36} rx={12} fill="#B45309" stroke={INK} strokeWidth={5} />
        {/* Chai Cup */}
        <g transform="translate(88, 0)">
          <path
            d={`M 16 ${-10 - steamRise} Q 8 ${-26 - steamRise} 18 ${-40 - steamRise}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={4}
            strokeLinecap="round"
            opacity={steamOpacity * 0.75}
          />
          <path
            d={`M 28 ${-6 - steamRise} Q 35 ${-22 - steamRise} 26 ${-36 - steamRise}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={4}
            strokeLinecap="round"
            opacity={steamOpacity * 0.75}
          />
          <rect x={0} y={4} width={44} height={32} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <path d="M 44 10 C 56 10, 56 26, 44 26" fill="none" stroke={INK} strokeWidth={4} />
        </g>
        {/* Open Developer Laptop on Coffee Table */}
        <g transform="translate(345, -28)">
          <rect x={0} y={0} width={118} height={64} rx={8} fill="#1E293B" stroke={INK} strokeWidth={4} />
          <rect x={7} y={7} width={104} height={50} rx={4} fill="#0F172A" />
          <line x1={16} y1={20} x2={68} y2={20} stroke="#38BDF8" strokeWidth={4} strokeLinecap="round" />
          <line x1={16} y1={32} x2={92} y2={32} stroke="#4ADE80" strokeWidth={4} strokeLinecap="round" />
          <line x1={16} y1={44} x2={54} y2={44} stroke="#FACC15" strokeWidth={4} strokeLinecap="round" />
          <polygon points="-14,64 132,64 142,74 -24,74" fill="#64748B" stroke={INK} strokeWidth={4} />
        </g>
      </g>
    </svg>
  );
};
