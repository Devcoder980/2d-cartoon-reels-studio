import { interpolate, spring } from 'remotion';
import type { AnimationMode, CharacterProp, Emotion } from '../engine/types';

export interface BodyPose {
  rootX: number;
  rootY: number;
  rootScale: number;
  torsoBobY: number;
  torsoTiltDeg: number;
  headBobY: number;
  headRotateDeg: number;
  /** Positive rotates viewer-left arm OUTWARD left (+deg). */
  leftArmDeg: number;
  /** Negative rotates viewer-right arm OUTWARD right (-deg). */
  rightArmDeg: number;
  /** Negative bends left forearm UP/INWARD (-deg). */
  leftForearmDeg: number;
  /** Positive bends right forearm UP/INWARD (+deg). */
  rightForearmDeg: number;
}

/**
 * Computes layered skeletal motion for breathing, talking gestures,
 * emotion posture, prop holding, entrance spring, and walking cycles.
 */
export function getBodyMovement(params: {
  frame: number;
  fps: number;
  emotion: Emotion;
  animation: AnimationMode;
  isTalking: boolean;
  mouthOpenness: number;
  prop?: CharacterProp;
}): BodyPose {
  const { frame, fps, emotion, animation, isTalking, mouthOpenness, prop } = params;

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.85 },
  });

  const rootScale = interpolate(entrance, [0, 1], [0.92, 1]);
  const entranceY = interpolate(entrance, [0, 1], [45, 0]);

  const breathing = Math.sin(frame / (fps * 0.55)) * 4;
  const talkEnergy = isTalking ? mouthOpenness : 0;

  let rootX = 0;
  let rootY = entranceY;
  let torsoBobY = breathing;
  let torsoTiltDeg = 0;
  let headBobY = breathing * 0.4 + (isTalking ? -talkEnergy * 5 : 0);
  let headRotateDeg = Math.sin(frame / (fps * 0.9)) * 1.8;

  let leftArmDeg = 18 + Math.sin(frame / (fps * 0.7)) * 3;
  let rightArmDeg = -18 - Math.sin(frame / (fps * 0.7)) * 3;
  let leftForearmDeg = -14;
  let rightForearmDeg = 14;

  if (emotion === 'angry') {
    torsoTiltDeg = Math.sin(frame * 0.45) * 1.6;
    headRotateDeg = -3 + Math.sin(frame * 0.35) * 3.5;
    leftArmDeg = 32;
    leftForearmDeg = -80;
    rightArmDeg = isTalking ? -56 - Math.sin(frame * 0.45) * 18 : -32;
    rightForearmDeg = isTalking ? 48 + Math.cos(frame * 0.45) * 16 : 80;
  } else if (emotion === 'proud') {
    torsoBobY -= 5;
    headBobY -= 4;
    headRotateDeg = -3 + Math.sin(frame * 0.14) * 2.5;
    leftArmDeg = 34;
    leftForearmDeg = -84; // Hand proudly on hip
    rightArmDeg = -34;
    rightForearmDeg = 84;
  } else if (emotion === 'confused') {
    torsoTiltDeg = 2.5;
    headRotateDeg = 7 + Math.sin(frame * 0.15) * 3;
    leftArmDeg = 52 + Math.sin(frame * 0.2) * 8;
    leftForearmDeg = -64;
    rightArmDeg = -52 - Math.cos(frame * 0.2) * 8;
    rightForearmDeg = 64;
  } else if (emotion === 'happy' || animation === 'celebrating') {
    torsoBobY += Math.abs(Math.sin(frame * 0.22)) * -10;
    headRotateDeg = Math.sin(frame * 0.22) * 5;
    leftArmDeg = 122 + Math.sin(frame * 0.28) * 14;
    rightArmDeg = -122 - Math.sin(frame * 0.28) * 14;
    leftForearmDeg = -22;
    rightForearmDeg = 22;
  } else if (emotion === 'sad') {
    torsoBobY += 8;
    headBobY += 10;
    headRotateDeg = -5 + Math.sin(frame * 0.08) * 1.5;
    leftArmDeg = 12;
    rightArmDeg = -12;
    leftForearmDeg = -8;
    rightForearmDeg = 8;
  } else if (emotion === 'surprised') {
    torsoBobY -= 6;
    headRotateDeg = 2;
    leftArmDeg = 68 + Math.sin(frame * 0.24) * 10;
    rightArmDeg = -68 - Math.sin(frame * 0.24) * 10;
    leftForearmDeg = -55;
    rightForearmDeg = 55;
  } else if (isTalking) {
    headRotateDeg = Math.sin(frame * 0.16) * 3.5 + talkEnergy * 2.5;
    leftArmDeg = 28 + Math.sin(frame * 0.24) * 16;
    rightArmDeg = -32 - Math.cos(frame * 0.2) * 18;
    leftForearmDeg = -46 + Math.sin(frame * 0.24) * 14;
    rightForearmDeg = 50 - Math.cos(frame * 0.2) * 14;
  }

  // Hold smartphone up forward in right hand when prop === 'phone'
  if (prop === 'phone') {
    rightArmDeg = -48 + Math.sin(frame * 0.22) * 5;
    rightForearmDeg = -85; // Raised up holding the phone!
    leftArmDeg = 28;
    leftForearmDeg = -75;
  }

  if (animation === 'walking') {
    const walkWave = Math.sin(frame * 0.26);
    rootX = Math.sin(frame * 0.04) * 24;
    rootY += Math.abs(walkWave) * -14;
    torsoTiltDeg += walkWave * 2.2;
    leftArmDeg = 20 + walkWave * 24;
    rightArmDeg = -20 + walkWave * 24;
  }

  return {
    rootX,
    rootY,
    rootScale,
    torsoBobY,
    torsoTiltDeg,
    headBobY,
    headRotateDeg,
    leftArmDeg,
    rightArmDeg,
    leftForearmDeg,
    rightForearmDeg,
  };
}
