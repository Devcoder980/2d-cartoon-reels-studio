import type { Emotion } from '../engine/types';

export interface ExpressionRig {
  leftBrowAngle: number;
  rightBrowAngle: number;
  browOffsetY: number;
  eyeScaleY: number;
  pupilScale: number;
  cheeksOpacity: number;
  showAngerVein: boolean;
  showSweatDrop: boolean;
  showSparkles: boolean;
  showQuestionMark: boolean;
  idleMouthCurve: 'smile' | 'frown' | 'tense' | 'surprised' | 'confused' | 'neutral';
}

const EXPRESSION_PRESETS: Record<Emotion, ExpressionRig> = {
  idle: {
    leftBrowAngle: 0,
    rightBrowAngle: 0,
    browOffsetY: 0,
    eyeScaleY: 1,
    pupilScale: 1,
    cheeksOpacity: 0.25,
    showAngerVein: false,
    showSweatDrop: false,
    showSparkles: false,
    showQuestionMark: false,
    idleMouthCurve: 'neutral',
  },
  talking: {
    leftBrowAngle: -3,
    rightBrowAngle: 3,
    browOffsetY: -2,
    eyeScaleY: 1.04,
    pupilScale: 1,
    cheeksOpacity: 0.35,
    showAngerVein: false,
    showSweatDrop: false,
    showSparkles: false,
    showQuestionMark: false,
    idleMouthCurve: 'smile',
  },
  happy: {
    leftBrowAngle: -6,
    rightBrowAngle: 6,
    browOffsetY: -5,
    eyeScaleY: 0.92,
    pupilScale: 1.08,
    cheeksOpacity: 0.65,
    showAngerVein: false,
    showSweatDrop: false,
    showSparkles: true,
    showQuestionMark: false,
    idleMouthCurve: 'smile',
  },
  proud: {
    leftBrowAngle: -8,
    rightBrowAngle: 8,
    browOffsetY: -6,
    eyeScaleY: 0.9,
    pupilScale: 1.05,
    cheeksOpacity: 0.55,
    showAngerVein: false,
    showSweatDrop: false,
    showSparkles: true,
    showQuestionMark: false,
    idleMouthCurve: 'smile',
  },
  confused: {
    leftBrowAngle: -12,
    rightBrowAngle: -7,
    browOffsetY: -4,
    eyeScaleY: 1.06,
    pupilScale: 0.95,
    cheeksOpacity: 0.25,
    showAngerVein: false,
    showSweatDrop: true,
    showSparkles: false,
    showQuestionMark: true,
    idleMouthCurve: 'confused',
  },
  sad: {
    leftBrowAngle: -14,
    rightBrowAngle: 14,
    browOffsetY: 2,
    eyeScaleY: 0.82,
    pupilScale: 1.12,
    cheeksOpacity: 0.15,
    showAngerVein: false,
    showSweatDrop: true,
    showSparkles: false,
    showQuestionMark: false,
    idleMouthCurve: 'frown',
  },
  angry: {
    leftBrowAngle: 17,
    rightBrowAngle: -17,
    browOffsetY: 5,
    eyeScaleY: 0.86,
    pupilScale: 0.85,
    cheeksOpacity: 0.55,
    showAngerVein: true,
    showSweatDrop: false,
    showSparkles: false,
    showQuestionMark: false,
    idleMouthCurve: 'tense',
  },
  surprised: {
    leftBrowAngle: -8,
    rightBrowAngle: 8,
    browOffsetY: -9,
    eyeScaleY: 1.18,
    pupilScale: 0.82,
    cheeksOpacity: 0.4,
    showAngerVein: false,
    showSweatDrop: false,
    showSparkles: true,
    showQuestionMark: false,
    idleMouthCurve: 'surprised',
  },
};

export function getExpressionRig(emotion: Emotion, frame: number, isTalking: boolean): ExpressionRig {
  const base = EXPRESSION_PRESETS[emotion] ?? EXPRESSION_PRESETS.idle;
  const microBrowLift = isTalking ? Math.sin(frame * 0.25) * 2.2 : Math.sin(frame * 0.06) * 0.6;

  return {
    ...base,
    browOffsetY: base.browOffsetY - Math.abs(microBrowLift),
  };
}
