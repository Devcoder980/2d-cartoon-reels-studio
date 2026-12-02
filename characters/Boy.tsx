import React from 'react';
import { getBodyMovement } from '../animations/BodyMovement';
import { getExpressionRig } from '../animations/Expressions';
import { getEyeBlinkState } from '../animations/EyeBlink';
import { FaceRig, INK, type CharacterComponentProps } from './FaceRig';

/**
 * Boy character (Rohan): energetic creator wearing an amber hoodie,
 * spiky dark hair, jeans, sneakers, and headphones around neck.
 */
export const Boy: React.FC<CharacterComponentProps> = ({
  frame,
  fps,
  emotion,
  animation,
  isTalking,
  lipSync,
  scale = 1,
}) => {
  const blink = getEyeBlinkState(frame, fps, 3);
  const expression = getExpressionRig(emotion, frame, isTalking);
  const pose = getBodyMovement({
    frame,
    fps,
    emotion,
    animation,
    isTalking,
    mouthOpenness: lipSync.openness,
  });

  const skin = '#F6C29B';
  const skinShadow = '#D69A72';

  return (
    <svg
      width={540 * scale}
      height={820 * scale}
      viewBox="0 0 540 820"
      style={{ overflow: 'visible' }}
    >
      <ellipse cx={270 + pose.rootX} cy={792} rx={110} ry={19} fill="#1E1B2E" opacity={0.18} />

      <g
        transform={`translate(${270 + pose.rootX}, ${790 + pose.rootY}) scale(${pose.rootScale}) translate(-270, -790)`}
      >
        {/* Jeans & Sneakers */}
        <g>
          <path d="M 210 562 L 265 562 L 258 760 L 214 760 Z" fill="#1D4ED8" stroke={INK} strokeWidth={5} />
          <path d="M 275 562 L 330 562 L 326 760 L 282 760 Z" fill="#1D4ED8" stroke={INK} strokeWidth={5} />
          {/* Sneakers */}
          <path d="M 196 765 Q 232 752 262 768 L 262 784 L 194 784 Z" fill="#EF4444" stroke={INK} strokeWidth={4.5} />
          <rect x={194} y={778} width={68} height={9} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <path d="M 278 768 Q 308 752 344 765 L 346 784 L 278 784 Z" fill="#EF4444" stroke={INK} strokeWidth={4.5} />
          <rect x={278} y={778} width={68} height={9} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        </g>

        {/* Hoodie Torso & Arms */}
        <g
          transform={`translate(270, ${530 + pose.torsoBobY}) rotate(${pose.torsoTiltDeg}) translate(-270, -530)`}
        >
          {/* Hoodie Body */}
          <path
            d="M 182 372 C 210 348, 330 348, 358 372 L 348 568 L 192 568 Z"
            fill="#F59E0B"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {/* Hoodie Pocket */}
          <path
            d="M 218 492 L 322 492 L 332 548 L 208 548 Z"
            fill="#D97706"
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          {/* Code / Lightning Emblem */}
          <circle cx={270} cy={436} r={26} fill="#1E1B2E" />
          <text
            x={270}
            y={445}
            textAnchor="middle"
            fill="#FBBF24"
            fontSize={24}
            fontWeight="900"
            fontFamily="monospace"
          >
            &lt;/&gt;
          </text>

          {/* Hoodie Strings */}
          <line x1={250} y1={374} x2={244} y2={425} stroke="#FEF3C7" strokeWidth={5} strokeLinecap="round" />
          <line x1={290} y1={374} x2={296} y2={425} stroke="#FEF3C7" strokeWidth={5} strokeLinecap="round" />

          {/* Headphones around neck */}
          <path
            d="M 218 358 Q 270 392 322 358"
            fill="none"
            stroke="#334155"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <rect x={208} y={352} width={18} height={28} rx={8} fill="#6366F1" stroke={INK} strokeWidth={3.5} />
          <rect x={314} y={352} width={18} height={28} rx={8} fill="#6366F1" stroke={INK} strokeWidth={3.5} />

          {/* Left Arm */}
          <g transform={`translate(180, 382) rotate(${pose.leftArmDeg})`}>
            <rect x={-17} y={0} width={34} height={102} rx={16} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 94) rotate(${pose.leftForearmDeg})`}>
              <rect x={-14} y={0} width={28} height={86} rx={14} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={92} r={19} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>

          {/* Right Arm */}
          <g transform={`translate(360, 382) rotate(${pose.rightArmDeg})`}>
            <rect x={-17} y={0} width={34} height={102} rx={16} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 94) rotate(${pose.rightForearmDeg})`}>
              <rect x={-14} y={0} width={28} height={86} rx={14} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={92} r={19} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>
        </g>

        {/* Neck & Head */}
        <g
          transform={`translate(270, ${325 + pose.headBobY}) rotate(${pose.headRotateDeg}) translate(-270, -325)`}
        >
          <rect x={246} y={295} width={48} height={66} rx={18} fill={skinShadow} stroke={INK} strokeWidth={4.5} />

          <FaceRig
            idPrefix="boy"
            skinColor={skin}
            skinShadow={skinShadow}
            eyeColor="#251B16"
            browColor="#1F1926"
            blink={blink}
            expression={expression}
            mouthShape={lipSync.shape}
            openness={lipSync.openness}
            isTalking={isTalking}
            frame={frame}
          >
            {/* Spiky Stylish Hair */}
            <path
              d="M 174 202 C 166 150, 195 100, 240 105 L 254 84 L 278 106 L 308 86 L 318 112 C 358 115, 374 158, 366 202 C 344 166, 315 156, 286 164 L 265 148 L 245 166 C 215 158, 192 172, 174 202 Z"
              fill="#1F1926"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
          </FaceRig>
        </g>
      </g>
    </svg>
  );
};
