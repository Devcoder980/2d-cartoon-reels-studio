import React from 'react';
import { getBodyMovement } from '../animations/BodyMovement';
import { getExpressionRig } from '../animations/Expressions';
import { getEyeBlinkState } from '../animations/EyeBlink';
import { FaceRig, INK, type CharacterComponentProps } from './FaceRig';

/**
 * Father character: layered SVG with collared office shirt, tie, glasses,
 * mustache, salt-and-pepper hair, and frame-driven expressions/lip-sync.
 */
export const Father: React.FC<CharacterComponentProps> = ({
  frame,
  fps,
  emotion,
  animation,
  isTalking,
  lipSync,
  scale = 1,
}) => {
  const blink = getEyeBlinkState(frame, fps, 2);
  const expression = getExpressionRig(emotion, frame, isTalking);
  const pose = getBodyMovement({
    frame,
    fps,
    emotion,
    animation,
    isTalking,
    mouthOpenness: lipSync.openness,
  });

  const skin = '#EAB088';
  const skinShadow = '#C98962';

  return (
    <svg
      width={540 * scale}
      height={820 * scale}
      viewBox="0 0 540 820"
      style={{ overflow: 'visible' }}
    >
      <ellipse cx={270 + pose.rootX} cy={792} rx={115} ry={20} fill="#1E1B2E" opacity={0.18} />

      <g
        transform={`translate(${270 + pose.rootX}, ${790 + pose.rootY}) scale(${pose.rootScale}) translate(-270, -790)`}
      >
        {/* Trousers & Shoes */}
        <g>
          <path d="M 205 560 L 265 560 L 258 765 L 210 765 Z" fill="#1E293B" stroke={INK} strokeWidth={5} />
          <path d="M 275 560 L 335 560 L 330 765 L 282 765 Z" fill="#1E293B" stroke={INK} strokeWidth={5} />
          <ellipse cx={228} cy={775} rx={32} ry={14} fill="#3F2E26" stroke={INK} strokeWidth={4.5} />
          <ellipse cx={312} cy={775} rx={32} ry={14} fill="#3F2E26" stroke={INK} strokeWidth={4.5} />
        </g>

        {/* Torso & Arms */}
        <g
          transform={`translate(270, ${530 + pose.torsoBobY}) rotate(${pose.torsoTiltDeg}) translate(-270, -530)`}
        >
          {/* Shirt */}
          <path
            d="M 180 365 C 204 345, 336 345, 360 365 L 348 565 L 192 565 Z"
            fill="#38BDF8"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {/* Belt */}
          <rect x={194} y={546} width={152} height={22} rx={6} fill="#3F2E26" stroke={INK} strokeWidth={4} />
          <rect x={256} y={546} width={28} height={22} rx={4} fill="#FBBF24" stroke={INK} strokeWidth={3.5} />

          {/* Shirt Collar & Tie */}
          <polygon points="240,350 270,388 252,402 225,365" fill="#E0F2FE" stroke={INK} strokeWidth={4} />
          <polygon points="300,350 270,388 288,402 315,365" fill="#E0F2FE" stroke={INK} strokeWidth={4} />
          <polygon points="262,384 278,384 285,495 270,516 255,495" fill="#DC2626" stroke={INK} strokeWidth={4} />

          {/* Shirt Pocket + Pen */}
          <rect x={296} y={422} width={36} height={40} rx={5} fill="#0EA5E9" stroke={INK} strokeWidth={3.5} />
          <rect x={306} y={404} width={6} height={22} rx={2} fill="#FBBF24" stroke={INK} strokeWidth={2.5} />

          {/* Left Arm */}
          <g transform={`translate(178, 376) rotate(${pose.leftArmDeg})`}>
            <rect x={-18} y={0} width={36} height={106} rx={17} fill="#38BDF8" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 98) rotate(${pose.leftForearmDeg})`}>
              <rect x={-14} y={0} width={28} height={92} rx={14} fill={skin} stroke={INK} strokeWidth={4.5} />
              {/* Watch */}
              <rect x={-15} y={64} width={30} height={11} rx={3} fill="#475569" stroke={INK} strokeWidth={3} />
              <circle cx={0} cy={95} r={19} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>

          {/* Right Arm */}
          <g transform={`translate(362, 376) rotate(${pose.rightArmDeg})`}>
            <rect x={-18} y={0} width={36} height={106} rx={17} fill="#38BDF8" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 98) rotate(${pose.rightForearmDeg})`}>
              <rect x={-14} y={0} width={28} height={92} rx={14} fill={skin} stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={95} r={19} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>
        </g>

        {/* Neck & Head */}
        <g
          transform={`translate(270, ${325 + pose.headBobY}) rotate(${pose.headRotateDeg}) translate(-270, -325)`}
        >
          <rect x={242} y={295} width={56} height={66} rx={20} fill={skinShadow} stroke={INK} strokeWidth={4.5} />

          <FaceRig
            idPrefix="father"
            skinColor={skin}
            skinShadow={skinShadow}
            eyeColor="#2A1E1A"
            browColor="#334155"
            blink={blink}
            expression={expression}
            mouthShape={lipSync.shape}
            openness={lipSync.openness}
            isTalking={isTalking}
            frame={frame}
          >
            {/* Side-parted Salt & Pepper Hair */}
            <path
              d="M 174 202 C 170 112, 370 110, 366 202 C 350 156, 304 146, 232 152 C 206 155, 184 176, 174 202 Z"
              fill="#334155"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            <path
              d="M 184 176 Q 214 144 252 146"
              fill="none"
              stroke="#94A3B8"
              strokeWidth={5}
              strokeLinecap="round"
            />

            {/* Glasses */}
            <g fill="rgba(255,255,255,0.18)" stroke={INK} strokeWidth={4.5}>
              <rect x={198} y={188} width={60} height={44} rx={12} />
              <rect x={282} y={188} width={60} height={44} rx={12} />
              <line x1={258} y1={206} x2={282} y2={206} />
              <line x1={178} y1={204} x2={198} y2={206} />
              <line x1={342} y1={206} x2={362} y2={204} />
            </g>

            {/* Warm Handlebar Mustache */}
            <path
              d="M 270 249 C 254 242, 234 254, 224 260 C 236 266, 258 263, 270 257 C 282 263, 304 266, 316 260 C 306 254, 286 242, 270 249 Z"
              fill="#334155"
              stroke={INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          </FaceRig>
        </g>
      </g>
    </svg>
  );
};
