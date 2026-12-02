import React from 'react';
import { getBodyMovement } from '../animations/BodyMovement';
import { getExpressionRig } from '../animations/Expressions';
import { getEyeBlinkState } from '../animations/EyeBlink';
import { FaceRig, INK, type CharacterComponentProps } from './FaceRig';

/**
 * Mother character: layered SVG with saree, pallu drape, bindi, jhumkas,
 * hair bun, blinking eyes, lip-synced mouth, and expressive arm gestures.
 */
export const Mother: React.FC<CharacterComponentProps> = ({
  frame,
  fps,
  emotion,
  animation,
  isTalking,
  lipSync,
  prop,
  scale = 1,
}) => {
  const blink = getEyeBlinkState(frame, fps, 1);
  const expression = getExpressionRig(emotion, frame, isTalking);
  const pose = getBodyMovement({
    frame,
    fps,
    emotion,
    animation,
    isTalking,
    mouthOpenness: lipSync.openness,
    prop,
  });

  const skin = '#F2B892';
  const skinShadow = '#D48F68';

  return (
    <svg
      width={540 * scale}
      height={820 * scale}
      viewBox="0 0 540 820"
      style={{ overflow: 'visible' }}
    >
      {/* Floor shadow */}
      <ellipse cx={270 + pose.rootX} cy={792} rx={115} ry={20} fill="#1E1B2E" opacity={0.18} />

      <g
        transform={`translate(${270 + pose.rootX}, ${790 + pose.rootY}) scale(${pose.rootScale}) translate(-270, -790)`}
      >
        {/* Legs & Sandals */}
        <g>
          <rect x={225} y={645} width={28} height={125} rx={12} fill={skinShadow} stroke={INK} strokeWidth={4.5} />
          <rect x={287} y={645} width={28} height={125} rx={12} fill={skinShadow} stroke={INK} strokeWidth={4.5} />
          <ellipse cx={233} cy={775} rx={26} ry={13} fill="#9D174D" stroke={INK} strokeWidth={4} />
          <ellipse cx={307} cy={775} rx={26} ry={13} fill="#9D174D" stroke={INK} strokeWidth={4} />
        </g>

        {/* Torso + Saree Skirt & Blouse */}
        <g
          transform={`translate(270, ${530 + pose.torsoBobY}) rotate(${pose.torsoTiltDeg}) translate(-270, -530)`}
        >
          {/* Left Arm (back/side) */}
          <g transform={`translate(182, 376) rotate(${pose.leftArmDeg})`}>
            <rect x={-16} y={0} width={32} height={104} rx={16} fill="#0F766E" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 96) rotate(${pose.leftForearmDeg})`}>
              <rect x={-13} y={0} width={26} height={88} rx={13} fill={skin} stroke={INK} strokeWidth={4.5} />
              {/* Gold bangles */}
              <rect x={-14} y={66} width={28} height={10} rx={4} fill="#F59E0B" stroke={INK} strokeWidth={3} />
              <circle cx={0} cy={92} r={18} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>

          {/* Right Arm */}
          <g transform={`translate(358, 376) rotate(${pose.rightArmDeg})`}>
            <rect x={-16} y={0} width={32} height={104} rx={16} fill="#0F766E" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 96) rotate(${pose.rightForearmDeg})`}>
              <rect x={-13} y={0} width={26} height={88} rx={13} fill={skin} stroke={INK} strokeWidth={4.5} />
              <rect x={-14} y={66} width={28} height={10} rx={4} fill="#F59E0B" stroke={INK} strokeWidth={3} />
              {prop === 'phone' && (
                <g transform="translate(-8, 62) rotate(75)">
                  <rect x={-20} y={-44} width={40} height={68} rx={7} fill="#0F172A" stroke={INK} strokeWidth={3.5} />
                  <rect x={-15} y={-36} width={30} height={50} rx={3} fill="#38BDF8" />
                  <circle cx={0} cy={19} r={3} fill="#94A3B8" />
                  <text x={0} y={-8} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight="900">
                    !
                  </text>
                </g>
              )}
              <circle cx={0} cy={92} r={18} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>

          {/* Saree Lower Skirt */}
          <path
            d="M 192 502 L 348 502 L 368 725 Q 270 742 172 725 Z"
            fill="#BE185D"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {/* Gold saree border */}
          <path
            d="M 174 700 Q 270 715 366 700 L 368 725 Q 270 742 172 725 Z"
            fill="#F59E0B"
            stroke={INK}
            strokeWidth={4}
          />
          {/* Saree pleats */}
          <path d="M 250 510 L 240 725" stroke="#831843" strokeWidth={4} />
          <path d="M 272 510 L 272 728" stroke="#831843" strokeWidth={4} />
          <path d="M 294 510 L 304 725" stroke="#831843" strokeWidth={4} />

          {/* Blouse */}
          <path
            d="M 185 364 C 210 344, 330 344, 355 364 L 340 482 L 200 482 Z"
            fill="#0F766E"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />

          {/* Saree Pallu Drape across torso */}
          <path
            d="M 196 355 L 244 352 L 352 505 L 336 530 L 185 452 Z"
            fill="#DB2777"
            stroke={INK}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <path
            d="M 218 353 L 244 352 L 352 505 L 336 516 Z"
            fill="#F59E0B"
            stroke={INK}
            strokeWidth={3}
          />

          {/* Necklace */}
          <path
            d="M 234 352 Q 270 385 306 352"
            fill="none"
            stroke="#FBBF24"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle cx={270} cy={371} r={7} fill="#F59E0B" stroke={INK} strokeWidth={2.5} />
        </g>

        {/* Neck & Head */}
        <g
          transform={`translate(270, ${325 + pose.headBobY}) rotate(${pose.headRotateDeg}) translate(-270, -325)`}
        >
          {/* Neck */}
          <rect x={244} y={295} width={52} height={66} rx={20} fill={skinShadow} stroke={INK} strokeWidth={4.5} />

          {/* Back Hair Bun */}
          <circle cx={270} cy={112} r={42} fill="#1E1826" stroke={INK} strokeWidth={5} />
          {/* Gajra / Hair band accent */}
          <path
            d="M 235 128 Q 270 112 305 128"
            fill="none"
            stroke="#FEF3C7"
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray="2 12"
          />
          <path
            d="M 170 220 C 165 130, 375 130, 370 220"
            fill="#1E1826"
            stroke={INK}
            strokeWidth={4.5}
          />

          {/* Jhumka Earrings */}
          <g fill="#FBBF24" stroke={INK} strokeWidth={3}>
            <circle cx={170} cy={238} r={6} />
            <path d="M 160 256 L 170 242 L 180 256 Z" />
            <circle cx={370} cy={238} r={6} />
            <path d="M 360 256 L 370 242 L 380 256 Z" />
          </g>

          <FaceRig
            idPrefix="mother"
            skinColor={skin}
            skinShadow={skinShadow}
            eyeColor="#2D1E17"
            lipColor="#BE185D"
            browColor="#1E1826"
            eyelashes
            blink={blink}
            expression={expression}
            mouthShape={lipSync.shape}
            openness={lipSync.openness}
            isTalking={isTalking}
            frame={frame}
          >
            {/* Front Parted Hair */}
            <path
              d="M 176 205 C 175 118, 365 118, 364 205 C 335 150, 290 144, 270 156 C 250 144, 205 150, 176 205 Z"
              fill="#1E1826"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            {/* Forehead Bindi */}
            <circle cx={270} cy={176} r={6.5} fill="#E11D48" stroke={INK} strokeWidth={2} />
            {/* Sindoor accent */}
            <path d="M 270 132 L 270 154" stroke="#E11D48" strokeWidth={5} strokeLinecap="round" />
          </FaceRig>
        </g>
      </g>
    </svg>
  );
};
