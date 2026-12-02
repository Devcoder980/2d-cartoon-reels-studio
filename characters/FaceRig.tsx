import React from 'react';
import type { MouthShape } from '../engine/types';
import type { EyeBlinkState } from '../animations/EyeBlink';
import type { ExpressionRig } from '../animations/Expressions';

export interface CharacterComponentProps {
  frame: number;
  fps: number;
  emotion: import('../engine/types').Emotion;
  animation: import('../engine/types').AnimationMode;
  isTalking: boolean;
  lipSync: import('../animations/LipSync').LipSyncFrameState;
  prop?: import('../engine/types').CharacterProp;
  scale?: number;
}

interface FaceRigProps {
  idPrefix: string;
  skinColor: string;
  skinShadow: string;
  eyeColor?: string;
  lipColor?: string;
  browColor?: string;
  eyelashes?: boolean;
  blink: EyeBlinkState;
  expression: ExpressionRig;
  mouthShape: MouthShape;
  openness: number;
  isTalking: boolean;
  frame: number;
  children?: React.ReactNode;
}

export const INK = '#1E1B2E';

/**
 * Shared layered SVG facial rig: ears, head base, eyes with blinking eyelids,
 * expressive eyebrows, nose, cheeks, 6 lip-sync mouth shapes, and comic emotion VFX.
 */
export const FaceRig: React.FC<FaceRigProps> = ({
  idPrefix,
  skinColor,
  skinShadow,
  eyeColor = '#2E1F18',
  lipColor = '#C95A6B',
  browColor = '#2A1D18',
  eyelashes = false,
  blink,
  expression,
  mouthShape,
  openness,
  isTalking,
  frame,
  children,
}) => {
  const eyeScaleY = Math.max(0.06, expression.eyeScaleY * (1 - blink.blinkAmount * 0.94));
  const leftEyeClipId = `${idPrefix}-left-eye-clip`;
  const rightEyeClipId = `${idPrefix}-right-eye-clip`;
  const mouthClipId = `${idPrefix}-mouth-clip`;

  const renderMouth = () => {
    if (!isTalking || mouthShape === 'closed') {
      switch (expression.idleMouthCurve) {
        case 'smile':
          return (
            <path
              d="M 244 268 Q 270 290 296 268"
              fill="none"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          );
        case 'frown':
          return (
            <path
              d="M 246 280 Q 270 262 294 280"
              fill="none"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          );
        case 'tense':
          return (
            <path
              d="M 244 274 Q 260 266 270 272 Q 280 266 296 274"
              fill="none"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          );
        case 'surprised':
          return (
            <ellipse
              cx={270}
              cy={274}
              rx={13}
              ry={16}
              fill="#6C1E2E"
              stroke={INK}
              strokeWidth={4}
            />
          );
        case 'confused':
          return (
            <path
              d="M 248 276 Q 262 269 272 276 Q 282 282 294 273"
              fill="none"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          );
        default:
          return (
            <path
              d="M 249 272 Q 270 279 291 272"
              fill="none"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          );
      }
    }

    let rx = 20;
    let ry = 10 + openness * 12;
    let pathD = `M ${270 - rx} 266 Q 270 ${266 - ry * 0.35} ${270 + rx} 266 Q 270 ${266 + ry * 1.45} ${270 - rx} 266 Z`;

    if (mouthShape === 'wide_open') {
      rx = 25;
      ry = 21;
      pathD = `M 244 263 Q 270 258 296 263 Q 294 294 270 294 Q 246 294 244 263 Z`;
    } else if (mouthShape === 'oh') {
      rx = 16;
      ry = 20;
      pathD = `M 253 272 C 253 256, 287 256, 287 272 C 287 290, 253 290, 253 272 Z`;
    } else if (mouthShape === 'ee') {
      rx = 27;
      ry = 11;
      pathD = `M 242 266 Q 270 261 298 266 Q 295 282 270 282 Q 245 282 242 266 Z`;
    } else if (mouthShape === 'fv') {
      rx = 21;
      ry = 8;
      pathD = `M 248 267 Q 270 264 292 267 Q 290 278 270 278 Q 250 278 248 267 Z`;
    }

    return (
      <g>
        <defs>
          <clipPath id={mouthClipId}>
            <path d={pathD} />
          </clipPath>
        </defs>
        <path d={pathD} fill="#5C1626" />
        <g clipPath={`url(#${mouthClipId})`}>
          {/* Upper teeth */}
          <rect x={242} y={258} width={56} height={11} rx={3} fill="#FFFFFF" />
          {/* Tongue */}
          <ellipse cx={270} cy={289} rx={18} ry={11} fill="#E66C7E" />
        </g>
        <path
          d={pathD}
          fill="none"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {eyelashes && (
          <path
            d="M 247 265 Q 270 261 293 265"
            fill="none"
            stroke={lipColor}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  const renderEye = (cx: number, clipId: string) => {
    const px = cx + blink.pupilOffsetX;
    const py = 211 + blink.pupilOffsetY;
    const pupilR = 8.5 * expression.pupilScale;

    return (
      <g transform={`translate(${cx}, 210) scale(1, ${eyeScaleY}) translate(${-cx}, -210)`}>
        <defs>
          <clipPath id={clipId}>
            <ellipse cx={cx} cy={210} rx={21} ry={24} />
          </clipPath>
        </defs>
        <ellipse cx={cx} cy={210} rx={21} ry={24} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <g clipPath={`url(#${clipId})`}>
          {/* Iris */}
          <circle cx={px} cy={py} r={13.5} fill={eyeColor} />
          {/* Pupil */}
          <circle cx={px} cy={py} r={pupilR} fill="#110E1A" />
          {/* Catchlights */}
          <circle cx={px - 4.5} cy={py - 5} r={4.2} fill="#FFFFFF" />
          <circle cx={px + 4} cy={py + 4} r={2} fill="#FFFFFF" opacity={0.85} />
          {/* Upper eyelid shadow */}
          <ellipse cx={cx} cy={189} rx={24} ry={10} fill={skinShadow} opacity={0.4} />
        </g>
        {eyelashes && (
          <g stroke={INK} strokeWidth={3.5} strokeLinecap="round">
            <path d={`M ${cx - 21} 197 L ${cx - 27} 190`} />
            <path d={`M ${cx - 14} 190 L ${cx - 18} 182`} />
            <path d={`M ${cx + 21} 197 L ${cx + 27} 190`} />
          </g>
        )}
      </g>
    );
  };

  const renderBlinkClosedLine = (cx: number) =>
    blink.blinkAmount > 0.72 ? (
      <path
        d={`M ${cx - 20} 212 Q ${cx} 219 ${cx + 20} 212`}
        fill="none"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    ) : null;

  return (
    <g>
      {/* Ears */}
      <g>
        <ellipse cx={172} cy={218} rx={16} ry={24} fill={skinColor} stroke={INK} strokeWidth={4.5} />
        <path
          d="M 170 208 Q 164 218 172 227"
          fill="none"
          stroke={skinShadow}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <ellipse cx={368} cy={218} rx={16} ry={24} fill={skinColor} stroke={INK} strokeWidth={4.5} />
        <path
          d="M 370 208 Q 376 218 368 227"
          fill="none"
          stroke={skinShadow}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      </g>

      {/* Head Base Shape */}
      <path
        d="M 178 196 C 178 118, 362 118, 362 196 C 362 268, 326 312, 270 314 C 214 312, 178 268, 178 196 Z"
        fill={skinColor}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {/* Chin soft highlight */}
      <ellipse cx={270} cy={296} rx={36} ry={10} fill={skinShadow} opacity={0.22} />

      {/* Cheeks */}
      <ellipse
        cx={202}
        cy={246}
        rx={18}
        ry={10}
        fill="#F47A8A"
        opacity={expression.cheeksOpacity}
      />
      <ellipse
        cx={338}
        cy={246}
        rx={18}
        ry={10}
        fill="#F47A8A"
        opacity={expression.cheeksOpacity}
      />

      {/* Eyes */}
      {renderEye(228, leftEyeClipId)}
      {renderEye(312, rightEyeClipId)}
      {renderBlinkClosedLine(228)}
      {renderBlinkClosedLine(312)}

      {/* Eyebrows */}
      <g
        transform={`translate(228, ${172 + expression.browOffsetY}) rotate(${expression.leftBrowAngle}) translate(-228, -172)`}
      >
        <path
          d="M 205 174 Q 228 164 250 173"
          fill="none"
          stroke={browColor}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
      </g>
      <g
        transform={`translate(312, ${172 + expression.browOffsetY}) rotate(${expression.rightBrowAngle}) translate(-312, -172)`}
      >
        <path
          d="M 290 173 Q 312 164 335 174"
          fill="none"
          stroke={browColor}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
      </g>

      {/* Nose */}
      <path
        d="M 271 215 Q 282 234 267 241"
        fill="none"
        stroke={skinShadow}
        strokeWidth={4.5}
        strokeLinecap="round"
      />

      {/* Mouth */}
      {renderMouth()}

      {/* Custom character facial accessories (bindi, mustache, glasses, front hair) */}
      {children}

      {/* Comic Emotion Overlays */}
      {expression.showAngerVein && (
        <g
          transform={`translate(332, 148) scale(${1 + Math.sin(frame * 0.45) * 0.12})`}
          stroke="#E11D48"
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
        >
          <path d="M -8 -10 Q -2 -2 -10 2" />
          <path d="M 8 -10 Q 2 -2 10 2" />
          <path d="M -10 10 Q -2 2 -8 -10" />
          <path d="M 10 10 Q 2 2 8 -10" />
        </g>
      )}
      {expression.showSweatDrop && (
        <g transform={`translate(350, ${168 + Math.sin(frame * 0.15) * 4})`}>
          <path
            d="M 0 0 C 8 12, 11 22, 0 26 C -11 22, -8 12, 0 0 Z"
            fill="#60A5FA"
            stroke={INK}
            strokeWidth={3}
          />
          <circle cx={-2} cy={16} r={2.5} fill="#FFFFFF" />
        </g>
      )}
      {expression.showSparkles && (
        <g fill="#FBBF24" stroke={INK} strokeWidth={2}>
          <path
            d="M 155 135 L 160 120 L 165 135 L 180 140 L 165 145 L 160 160 L 155 145 L 140 140 Z"
            transform={`scale(${0.7 + Math.abs(Math.sin(frame * 0.2)) * 0.35})`}
            style={{ transformOrigin: '160px 140px' }}
          />
          <path
            d="M 380 125 L 384 113 L 388 125 L 400 129 L 388 133 L 384 145 L 380 133 L 368 129 Z"
            transform={`scale(${0.75 + Math.abs(Math.cos(frame * 0.22)) * 0.3})`}
            style={{ transformOrigin: '384px 129px' }}
          />
        </g>
      )}
      {expression.showQuestionMark && (
        <g transform={`translate(372, ${124 + Math.sin(frame * 0.18) * 5})`}>
          <circle cx={0} cy={0} r={24} fill="#FACC15" stroke={INK} strokeWidth={3.5} />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={INK}
            fontSize={32}
            fontWeight="900"
            fontFamily="sans-serif"
          >
            ?
          </text>
        </g>
      )}
    </g>
  );
};
