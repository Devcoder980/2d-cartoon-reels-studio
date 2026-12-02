import React from 'react';
import { getBodyMovement } from '../animations/BodyMovement';
import { getExpressionRig } from '../animations/Expressions';
import { getEyeBlinkState } from '../animations/EyeBlink';
import { FaceRig, INK, type CharacterComponentProps } from './FaceRig';

/**
 * Girl character (Ananya): layered SVG with coral kurti + denim jacket,
 * twin pigtails with yellow ribbons, star earrings, and expressive animation.
 */
export const Girl: React.FC<CharacterComponentProps> = ({
  frame,
  fps,
  emotion,
  animation,
  isTalking,
  lipSync,
  scale = 1,
}) => {
  const blink = getEyeBlinkState(frame, fps, 4);
  const expression = getExpressionRig(emotion, frame, isTalking);
  const pose = getBodyMovement({
    frame,
    fps,
    emotion,
    animation,
    isTalking,
    mouthOpenness: lipSync.openness,
  });

  const skin = '#F7C7A3';
  const skinShadow = '#D99E76';
  const hairBounce = Math.sin(frame * 0.18) * 3;

  return (
    <svg
      width={540 * scale}
      height={820 * scale}
      viewBox="0 0 540 820"
      style={{ overflow: 'visible' }}
    >
      <ellipse cx={270 + pose.rootX} cy={792} rx={105} ry={18} fill="#1E1B2E" opacity={0.18} />

      <g
        transform={`translate(${270 + pose.rootX}, ${790 + pose.rootY}) scale(${pose.rootScale}) translate(-270, -790)`}
      >
        {/* Leggings & Shoes */}
        <g>
          <rect x={224} y={620} width={28} height={145} rx={12} fill="#312E81" stroke={INK} strokeWidth={4.5} />
          <rect x={288} y={620} width={28} height={145} rx={12} fill="#312E81" stroke={INK} strokeWidth={4.5} />
          <ellipse cx={233} cy={774} rx={26} ry={13} fill="#F43F5E" stroke={INK} strokeWidth={4} />
          <ellipse cx={307} cy={774} rx={26} ry={13} fill="#F43F5E" stroke={INK} strokeWidth={4} />
        </g>

        {/* Torso & Arms */}
        <g
          transform={`translate(270, ${530 + pose.torsoBobY}) rotate(${pose.torsoTiltDeg}) translate(-270, -530)`}
        >
          {/* Coral Tunic / Kurti */}
          <path
            d="M 198 368 L 342 368 L 366 645 Q 270 662 174 645 Z"
            fill="#FB7185"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {/* Denim Jacket Vest */}
          <path
            d="M 192 364 L 245 360 L 245 485 L 188 485 Z"
            fill="#3B82F6"
            stroke={INK}
            strokeWidth={4.5}
          />
          <path
            d="M 295 360 L 348 364 L 352 485 L 295 485 Z"
            fill="#3B82F6"
            stroke={INK}
            strokeWidth={4.5}
          />
          {/* Floral/Gold hem trim */}
          <path
            d="M 177 624 Q 270 640 363 624"
            fill="none"
            stroke="#FDE047"
            strokeWidth={6}
            strokeDasharray="10 10"
          />

          {/* Left Arm */}
          <g transform={`translate(188, 378) rotate(${pose.leftArmDeg})`}>
            <rect x={-15} y={0} width={30} height={96} rx={14} fill="#3B82F6" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 88) rotate(${pose.leftForearmDeg})`}>
              <rect x={-12} y={0} width={24} height={82} rx={12} fill={skin} stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={86} r={17} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>

          {/* Right Arm */}
          <g transform={`translate(352, 378) rotate(${pose.rightArmDeg})`}>
            <rect x={-15} y={0} width={30} height={96} rx={14} fill="#3B82F6" stroke={INK} strokeWidth={4.5} />
            <g transform={`translate(0, 88) rotate(${pose.rightForearmDeg})`}>
              <rect x={-12} y={0} width={24} height={82} rx={12} fill={skin} stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={86} r={17} fill={skin} stroke={INK} strokeWidth={4.5} />
            </g>
          </g>
        </g>

        {/* Neck & Head */}
        <g
          transform={`translate(270, ${325 + pose.headBobY}) rotate(${pose.headRotateDeg}) translate(-270, -325)`}
        >
          {/* Twin Pigtails (behind head) */}
          <g transform={`translate(0, ${hairBounce})`}>
            <path
              d="M 176 165 C 125 170, 118 245, 142 290 C 165 270, 172 225, 182 190 Z"
              fill="#271C2E"
              stroke={INK}
              strokeWidth={4.5}
            />
            <path
              d="M 364 165 C 415 170, 422 245, 398 290 C 375 270, 368 225, 358 190 Z"
              fill="#271C2E"
              stroke={INK}
              strokeWidth={4.5}
            />
            {/* Yellow Scrunchies */}
            <circle cx={175} cy={170} r={11} fill="#FACC15" stroke={INK} strokeWidth={3.5} />
            <circle cx={365} cy={170} r={11} fill="#FACC15" stroke={INK} strokeWidth={3.5} />
          </g>

          <rect x={247} y={295} width={46} height={66} rx={18} fill={skinShadow} stroke={INK} strokeWidth={4.5} />

          {/* Star Earrings */}
          <circle cx={170} cy={239} r={7} fill="#FACC15" stroke={INK} strokeWidth={3} />
          <circle cx={370} cy={239} r={7} fill="#FACC15" stroke={INK} strokeWidth={3} />

          <FaceRig
            idPrefix="girl"
            skinColor={skin}
            skinShadow={skinShadow}
            eyeColor="#2C1A1D"
            lipColor="#E11D48"
            browColor="#271C2E"
            eyelashes
            blink={blink}
            expression={expression}
            mouthShape={lipSync.shape}
            openness={lipSync.openness}
            isTalking={isTalking}
            frame={frame}
          >
            {/* Cute Bangs */}
            <path
              d="M 175 198 C 176 112, 364 112, 365 198 C 340 162, 312 152, 286 168 C 272 152, 250 150, 232 168 C 208 154, 188 172, 175 198 Z"
              fill="#271C2E"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            {/* Hairclip */}
            <rect x={312} y={145} width={22} height={9} rx={4} fill="#F43F5E" stroke={INK} strokeWidth={2.5} transform="rotate(15 323 149)" />
          </FaceRig>
        </g>
      </g>
    </svg>
  );
};
