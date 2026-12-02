export interface EyeBlinkState {
  /** 0 = fully open, 1 = fully closed */
  blinkAmount: number;
  pupilOffsetX: number;
  pupilOffsetY: number;
}

/**
 * Generates organic blinking and subtle eye-dart motion from frame number.
 */
export function getEyeBlinkState(frame: number, fps: number, seed = 0): EyeBlinkState {
  const cycleFrames = Math.round(fps * 3.4);
  const shifted = frame + seed * 29;
  const cycleIndex = Math.floor(shifted / cycleFrames);
  const localFrame = shifted % cycleFrames;

  // Pseudo-random offset within each cycle so blinks do not feel metronomic
  const blinkStart = 18 + ((cycleIndex * 37 + seed * 13) % Math.max(12, cycleFrames - 34));
  const blinkDuration = 8;

  let blinkAmount = 0;
  if (localFrame >= blinkStart && localFrame < blinkStart + blinkDuration) {
    const progress = (localFrame - blinkStart) / (blinkDuration - 1);
    blinkAmount = Math.sin(progress * Math.PI);
  }

  // Subtle double blink every 4th cycle
  const doubleBlinkStart = blinkStart + 11;
  if (
    cycleIndex % 4 === 2 &&
    localFrame >= doubleBlinkStart &&
    localFrame < doubleBlinkStart + blinkDuration
  ) {
    const progress = (localFrame - doubleBlinkStart) / (blinkDuration - 1);
    blinkAmount = Math.max(blinkAmount, Math.sin(progress * Math.PI));
  }

  // Gentle eye glance every couple of seconds
  const glancePhase = Math.sin((frame + seed * 17) / (fps * 1.7));
  const pupilOffsetX = Math.abs(glancePhase) > 0.85 ? Math.sign(glancePhase) * 2.2 : 0;
  const pupilOffsetY = Math.cos((frame + seed * 11) / (fps * 2.3)) * 0.8;

  return {
    blinkAmount,
    pupilOffsetX,
    pupilOffsetY,
  };
}
