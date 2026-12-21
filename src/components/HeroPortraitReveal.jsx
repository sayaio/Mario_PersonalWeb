import { useEffect, useRef, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';

// Fine-tune dual-portrait geometry here if either PNG asset changes.
// Both profile-1.png & profile-2.png share a ~2:3 aspect ratio, 25.2% transparent
// top margin, 99.9% bottom flush edge, and ~50.95% horizontal head center.
const PORTRAIT_ALIGN = {
  heightRatio: 0.91, // target visible portrait height as fraction of hero height
  visibleTopRatio: 0.252, // shared top transparent headspace in both PNGs
  topClearancePx: 92, // breathing room kept clear below the fixed floating navbar
  base: { scale: 1, offsetX: 0, offsetY: 0 },
  aura: { scale: 1, offsetX: 0, offsetY: 0 },
};

const REVEAL_CONFIG = {
  // Bidirectional crosshair slide brush settings (identical for Foto 1 ↔ Foto 2)
  brushRadiusRatio: 0.2,
  minBrushRadius: 92,
  maxBrushRadius: 184,
  trailLifetimeSec: 0.54, // smooth gradual fade duration; decay begins immediately
  stampSpacingPx: 11, // interpolated spacing so fast slides form a continuous ribbon
  maxTrailStamps: 72,
  // Organic multi-origin noise burn transition (Foto 1 ↔ Foto 2)
  burnDurationSec: 0.88,
  burnEdgeHalfWidth: 0.026,
  burnEmberBackWidth: 0.078,
  burnEmberFrontWidth: 0.06,
};

// Deterministic 2D hash for seeded gradient noise
function hash2(ix, iy, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function valueNoise2D(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = fade(x - ix);
  const fy = fade(y - iy);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
}

function fbm2D(x, y, seed, octaves = 5) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * valueNoise2D(x * freq, y * freq, seed + i * 31);
    norm += amp;
    freq *= 2.03;
    amp *= 0.52;
  }
  return sum / norm;
}

// Precompute a domain-warped multi-origin organic burn dissolve map once on load/resize
function buildBurnField(bw, bh) {
  const field = new Float32Array(bw * bh);

  // Multiple ignition seeds distributed across the portrait (face/chest, snake coils, gopher, torso)
  const seeds = [
    { x: 0.49, y: 0.34, w: 1.0 },
    { x: 0.24, y: 0.44, w: 0.94 },
    { x: 0.77, y: 0.39, w: 0.96 },
    { x: 0.5, y: 0.79, w: 0.92 },
    { x: 0.5, y: 0.14, w: 0.88 },
  ];

  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let y = 0; y < bh; y += 1) {
    const v = y / Math.max(1, bh - 1);
    for (let x = 0; x < bw; x += 1) {
      const u = x / Math.max(1, bw - 1);

      // Slight domain warp creates organic curling flame/paper edges
      const wx = fbm2D(u * 4.2 + 1.7, v * 4.8 + 0.9, 11, 3) - 0.5;
      const wy = fbm2D(u * 4.2 + 6.3, v * 4.8 + 3.1, 29, 3) - 0.5;
      const warpedNoise = fbm2D(u * 5.6 + wx * 1.45, v * 6.4 + wy * 1.45, 73, 5);

      let minDist = Infinity;
      for (let s = 0; s < seeds.length; s += 1) {
        const seed = seeds[s];
        const dx = (u - seed.x) * 1.08;
        const dy = (v - seed.y) * 1.18;
        const dist = Math.hypot(dx, dy) / seed.w;
        if (dist < minDist) minDist = dist;
      }

      // Combine warped procedural noise with multi-point organic ignition fronts
      const combined = warpedNoise * 0.62 + Math.min(1, minDist * 1.65) * 0.38;
      const idx = y * bw + x;
      field[idx] = combined;
      if (combined < minVal) minVal = combined;
      if (combined > maxVal) maxVal = combined;
    }
  }

  // Normalize strictly to [0.09, 0.91] so p=0 is 100% unburned and p=1 is 100% burned
  const span = Math.max(0.0001, maxVal - minVal);
  for (let i = 0; i < field.length; i += 1) {
    field[i] = 0.09 + ((field[i] - minVal) / span) * 0.82;
  }

  return field;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function computeDestRect(img, width, height, layerAlign) {
  const naturalRatio = img.naturalWidth / img.naturalHeight;
  const isCompact = width < 1024;

  // On desktop aim for ~91% visible subject height while clearing the fixed capsule navbar.
  // On tablet/mobile cap horizontal span so the wider snake coils in profile-2.png never clip.
  const targetVisibleH = Math.min(
    height * PORTRAIT_ALIGN.heightRatio,
    Math.max(240, height - PORTRAIT_ALIGN.topClearancePx)
  );
  const rawHFromHeight = targetVisibleH / (1 - PORTRAIT_ALIGN.visibleTopRatio);

  const maxAllowedWidth = isCompact ? width * 0.98 : Math.min(width * 0.78, 760);
  const rawWFromHeight = rawHFromHeight * naturalRatio;

  let baseW = rawWFromHeight;
  let baseH = rawHFromHeight;
  if (rawWFromHeight > maxAllowedWidth) {
    baseW = maxAllowedWidth;
    baseH = baseW / naturalRatio;
  }

  const destW = baseW * layerAlign.scale;
  const destH = baseH * layerAlign.scale;
  const destX = (width - destW) / 2 + layerAlign.offsetX;
  const destY = height - destH + layerAlign.offsetY;

  return { destX, destY, destW, destH };
}

export default function HeroPortraitReveal({
  interactionRef,
  isFullReveal = false,
}) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [imagesReady, setImagesReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // All animation state kept in refs for a single managed 60fps requestAnimationFrame loop
  const engineRef = useRef({
    baseImg: null,
    auraImg: null,
    baseBuffer: null,
    auraBuffer: null,
    silhouetteBuffer: null,
    maskBuffer: null,
    compositeBuffer: null,
    burnMaskBuffer: null,
    burnEmberBuffer: null,
    burnLayerBuffer: null,
    burnMaskImageData: null,
    burnEmberImageData: null,
    burnField: null,
    burnBox: null, // { x, y, w, h, bw, bh }
    width: 0,
    height: 0,
    dpr: 1,
    destRectBase: null,
    destRectAura: null,
    // Crosshair slide trail state (bidirectional, zero rings, immediate smooth decay)
    trailPoints: [],
    lastPointerX: 0,
    lastPointerY: 0,
    hasLastPointer: false,
    brushRadius: 150,
    // Mode & organic burn transition state
    activeMode: isFullReveal ? 'aura' : 'base', // settled photo when not burning
    burnActive: false,
    burnFrom: 'base',
    burnTo: 'aura',
    burnProgress: 0,
    burnTarget: 1,
    burnInvertNoise: false,
    // Frame scheduling
    rafId: null,
    lastTime: 0,
    reducedMotion: false,
    scheduleFrame: null,
  });

  // Track prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => {
      setReducedMotion(e.matches);
      const engine = engineRef.current;
      engine.reducedMotion = e.matches;
      if (e.matches) {
        engine.trailPoints = [];
        engine.hasLastPointer = false;
        if (engine.burnActive) {
          engine.activeMode = engine.burnTarget >= 0.5 ? engine.burnTo : engine.burnFrom;
          engine.burnActive = false;
          engine.burnProgress = 0;
        }
      }
      engine.scheduleFrame?.();
    };
    engineRef.current.reducedMotion = mq.matches;
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Trigger bidirectional organic burn transition when "Show Aura" toggles
  useEffect(() => {
    const engine = engineRef.current;
    const desiredMode = isFullReveal ? 'aura' : 'base';

    if (engine.reducedMotion) {
      engine.activeMode = desiredMode;
      engine.burnActive = false;
      engine.burnProgress = 0;
      engine.trailPoints = [];
      engine.hasLastPointer = false;
      engine.scheduleFrame?.();
      return;
    }

    if (engine.burnActive) {
      // Mid-burn rapid toggle: smoothly reverse back or resume forward without jumping
      if (desiredMode === engine.burnTo) {
        engine.burnTarget = 1;
      } else {
        engine.burnTarget = 0;
      }
      engine.scheduleFrame?.();
      return;
    }

    if (desiredMode !== engine.activeMode) {
      // Clear any active hover trail so it never clashes with the burn transition
      engine.trailPoints = [];
      engine.hasLastPointer = false;

      engine.burnFrom = engine.activeMode;
      engine.burnTo = desiredMode;
      engine.burnProgress = 0;
      engine.burnTarget = 1;
      engine.burnInvertNoise = desiredMode === 'base';
      engine.burnActive = true;
      engine.lastTime = 0;
      engine.scheduleFrame?.();
    }
  }, [isFullReveal]);

  // Preload portraits and manage single 60fps Canvas 2D compositing loop
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const engine = engineRef.current;
    let disposed = false;

    const createOffscreen = () => document.createElement('canvas');
    engine.baseBuffer = createOffscreen();
    engine.auraBuffer = createOffscreen();
    engine.silhouetteBuffer = createOffscreen();
    engine.maskBuffer = createOffscreen();
    engine.compositeBuffer = createOffscreen();
    engine.burnMaskBuffer = createOffscreen();
    engine.burnEmberBuffer = createOffscreen();
    engine.burnLayerBuffer = createOffscreen();

    const bakeBuffers = () => {
      const { width, height, dpr, baseImg, auraImg } = engine;
      if (
        !width ||
        !height ||
        !baseImg?.naturalWidth ||
        !auraImg?.naturalWidth
      ) {
        return;
      }

      const pw = Math.round(width * dpr);
      const ph = Math.round(height * dpr);

      canvas.width = pw;
      canvas.height = ph;

      for (const buf of [
        engine.baseBuffer,
        engine.auraBuffer,
        engine.silhouetteBuffer,
        engine.maskBuffer,
        engine.compositeBuffer,
        engine.burnLayerBuffer,
      ]) {
        buf.width = pw;
        buf.height = ph;
      }

      engine.brushRadius = Math.max(
        REVEAL_CONFIG.minBrushRadius,
        Math.min(REVEAL_CONFIG.maxBrushRadius, height * REVEAL_CONFIG.brushRadiusRatio)
      );

      // Base portrait (Foto 1) — completely pure, zero yellow aura
      const baseRect = computeDestRect(baseImg, width, height, PORTRAIT_ALIGN.base);
      engine.destRectBase = baseRect;
      const bCtx = engine.baseBuffer.getContext('2d');
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bCtx.clearRect(0, 0, width, height);
      bCtx.imageSmoothingEnabled = true;
      bCtx.imageSmoothingQuality = 'high';
      bCtx.drawImage(baseImg, baseRect.destX, baseRect.destY, baseRect.destW, baseRect.destH);

      // Alternate portrait (Foto 2 with Python snake & blue Golang mascot) — pure, zero persistent aura
      const auraRect = computeDestRect(auraImg, width, height, PORTRAIT_ALIGN.aura);
      engine.destRectAura = auraRect;
      const aCtx = engine.auraBuffer.getContext('2d');
      aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      aCtx.clearRect(0, 0, width, height);
      aCtx.imageSmoothingEnabled = true;
      aCtx.imageSmoothingQuality = 'high';
      aCtx.drawImage(auraImg, auraRect.destX, auraRect.destY, auraRect.destW, auraRect.destH);

      // Combined alpha silhouette (used only during active burn so ember fire hugs both portraits)
      const sCtx = engine.silhouetteBuffer.getContext('2d');
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sCtx.clearRect(0, 0, width, height);
      sCtx.drawImage(baseImg, baseRect.destX, baseRect.destY, baseRect.destW, baseRect.destH);
      sCtx.drawImage(auraImg, auraRect.destX, auraRect.destY, auraRect.destW, auraRect.destH);

      // Compute tight visible portrait bounding box for crisp, fast offscreen burn noise field
      const left = Math.max(0, Math.floor(Math.min(baseRect.destX, auraRect.destX) - 10));
      const right = Math.min(
        width,
        Math.ceil(Math.max(baseRect.destX + baseRect.destW, auraRect.destX + auraRect.destW) + 10)
      );
      const top = Math.max(
        0,
        Math.floor(
          Math.min(
            baseRect.destY + baseRect.destH * Math.max(0, PORTRAIT_ALIGN.visibleTopRatio - 0.03),
            auraRect.destY + auraRect.destH * Math.max(0, PORTRAIT_ALIGN.visibleTopRatio - 0.03)
          )
        )
      );
      const boxW = Math.max(120, right - left);
      const boxH = Math.max(120, height - top);

      // Cap noise map resolution for locked 60fps across all hardware while staying crisp
      const scaleFactor = Math.min(0.72, 340 / boxW, 420 / boxH);
      const bw = Math.max(140, Math.round(boxW * scaleFactor));
      const bh = Math.max(160, Math.round(boxH * scaleFactor));

      engine.burnBox = { x: left, y: top, w: boxW, h: boxH, bw, bh };
      engine.burnMaskBuffer.width = bw;
      engine.burnMaskBuffer.height = bh;
      engine.burnEmberBuffer.width = bw;
      engine.burnEmberBuffer.height = bh;

      const bmCtx = engine.burnMaskBuffer.getContext('2d');
      const beCtx = engine.burnEmberBuffer.getContext('2d');
      engine.burnMaskImageData = bmCtx.createImageData(bw, bh);
      engine.burnEmberImageData = beCtx.createImageData(bw, bh);
      engine.burnField = buildBurnField(bw, bh);
    };

    const getBufferForMode = (mode) =>
      mode === 'aura' ? engine.auraBuffer : engine.baseBuffer;

    const renderBurnFrame = (pw, ph) => {
      const box = engine.burnBox;
      const field = engine.burnField;
      if (!box || !field) return;

      const { bw, bh } = box;
      const easedP = easeInOutCubic(Math.max(0, Math.min(1, engine.burnProgress)));

      // Soft envelope guarantees 0.000 ember glow at both p=0 and p=1 (no lingering yellow!)
      const emberEnv =
        smoothstep(0.0, 0.09, engine.burnProgress) *
        smoothstep(1.0, 0.89, engine.burnProgress);

      const maskPixels = engine.burnMaskImageData.data;
      const emberPixels = engine.burnEmberImageData.data;

      const edge = REVEAL_CONFIG.burnEdgeHalfWidth;
      const backW = REVEAL_CONFIG.burnEmberBackWidth;
      const frontW = REVEAL_CONFIG.burnEmberFrontWidth;
      const invert = engine.burnInvertNoise;

      for (let i = 0; i < field.length; i += 1) {
        const nVal = invert ? 1 - field[i] : field[i];
        const d = nVal - easedP;
        const pIdx = i * 4;

        // Smooth organic dissolve mask for incoming portrait (toBuffer)
        let toAlpha;
        if (d <= -edge) {
          toAlpha = 255;
        } else if (d >= edge) {
          toAlpha = 0;
        } else {
          toAlpha = Math.round((1 - smoothstep(-edge, edge, d)) * 255);
        }

        maskPixels[pIdx] = 255;
        maskPixels[pIdx + 1] = 255;
        maskPixels[pIdx + 2] = 255;
        maskPixels[pIdx + 3] = toAlpha;

        // Thin glowing organic burn ember seam (gold -> bright yellow -> amber -> toasted edge)
        if (emberEnv > 0.002 && d > -backW && d < frontW) {
          let r = 0;
          let g = 0;
          let b = 0;
          let a = 0;

          if (d >= -0.015 && d <= 0.013) {
            // Blazing white-gold to electric gold core right along the burning seam
            const coreT = 1 - Math.abs(d + 0.001) / 0.015;
            r = 255;
            g = Math.round(lerp(208, 246, coreT));
            b = Math.round(lerp(18, 178, coreT));
            a = Math.round((0.88 + 0.12 * coreT) * emberEnv * 255);
          } else if (d < -0.015) {
            // Trailing golden -> vivid amber glow fading smoothly into revealed photo
            const t = (-d - 0.015) / (backW - 0.015);
            const falloff = Math.pow(1 - t, 1.55);
            r = Math.round(lerp(255, 212, t));
            g = Math.round(lerp(196, 86, t));
            b = Math.round(lerp(12, 0, t));
            a = Math.round(falloff * 0.85 * emberEnv * 255);
          } else {
            // Leading amber-orange -> subtle dark toasted scorch seam on unburned edge
            const t = (d - 0.013) / (frontW - 0.013);
            if (t < 0.56) {
              const hotT = t / 0.56;
              const falloff = 1 - hotT * 0.5;
              r = Math.round(lerp(255, 218, hotT));
              g = Math.round(lerp(192, 74, hotT));
              b = Math.round(lerp(0, 6, hotT));
              a = Math.round(falloff * 0.82 * emberEnv * 255);
            } else {
              const charT = (t - 0.56) / 0.44;
              const falloff = Math.pow(1 - charT, 1.4);
              r = Math.round(lerp(96, 36, charT));
              g = Math.round(lerp(36, 14, charT));
              b = Math.round(lerp(6, 4, charT));
              a = Math.round(falloff * 0.52 * emberEnv * 255);
            }
          }

          emberPixels[pIdx] = r;
          emberPixels[pIdx + 1] = g;
          emberPixels[pIdx + 2] = b;
          emberPixels[pIdx + 3] = a;
        } else {
          emberPixels[pIdx + 3] = 0;
        }
      }

      const bmCtx = engine.burnMaskBuffer.getContext('2d');
      bmCtx.putImageData(engine.burnMaskImageData, 0, 0);

      const beCtx = engine.burnEmberBuffer.getContext('2d');
      beCtx.putImageData(engine.burnEmberImageData, 0, 0);

      const fromBuf = getBufferForMode(engine.burnFrom);
      const toBuf = getBufferForMode(engine.burnTo);
      const { dpr, width, height } = engine;

      // Step 1: Draw outgoing portrait with organic burn holes cleanly carved out (true alpha dissolve)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, pw, ph);
      ctx.drawImage(fromBuf, 0, 0);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(engine.burnMaskBuffer, box.x, box.y, box.w, box.h);

      // Step 2: Compose incoming portrait clipped strictly by the matching organic burn mask
      const cCtx = engine.compositeBuffer.getContext('2d');
      cCtx.setTransform(1, 0, 0, 1, 0, 0);
      cCtx.globalCompositeOperation = 'source-over';
      cCtx.clearRect(0, 0, pw, ph);
      cCtx.drawImage(toBuf, 0, 0);

      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cCtx.globalCompositeOperation = 'destination-in';
      cCtx.imageSmoothingEnabled = true;
      cCtx.imageSmoothingQuality = 'high';
      cCtx.drawImage(engine.burnMaskBuffer, box.x, box.y, box.w, box.h);

      // Layer masked incoming portrait into the carved regions using true alpha union
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(engine.compositeBuffer, 0, 0);

      // Step 3: Draw ember fire strictly masked to the portrait silhouette so it never bleeds into empty sky
      if (emberEnv > 0.002) {
        const lCtx = engine.burnLayerBuffer.getContext('2d');
        lCtx.setTransform(1, 0, 0, 1, 0, 0);
        lCtx.globalCompositeOperation = 'source-over';
        lCtx.clearRect(0, 0, pw, ph);
        lCtx.drawImage(engine.silhouetteBuffer, 0, 0);

        lCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lCtx.globalCompositeOperation = 'source-in';
        lCtx.imageSmoothingEnabled = true;
        lCtx.imageSmoothingQuality = 'high';
        lCtx.drawImage(engine.burnEmberBuffer, box.x, box.y, box.w, box.h);

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(engine.burnLayerBuffer, 0, 0);

        // Delicate additive glow pass during active burn only (fades to 0 at p=0 and p=1)
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.28 * emberEnv;
        ctx.drawImage(engine.burnLayerBuffer, 0, 0);
        ctx.restore();
      }
    };

    const drawFrame = (timestamp) => {
      engine.rafId = null;
      if (disposed || !engine.width || !engine.height) return;

      const dt = engine.lastTime
        ? Math.min(0.05, Math.max(0.001, (timestamp - engine.lastTime) / 1000))
        : 1 / 60;
      engine.lastTime = timestamp;

      const { dpr } = engine;
      const pw = Math.round(engine.width * dpr);
      const ph = Math.round(engine.height * dpr);

      // Branch A: Organic multi-origin noise burn transition (Foto 1 ↔ Foto 2)
      if (engine.burnActive && engine.burnBox && engine.burnField) {
        const step = dt / REVEAL_CONFIG.burnDurationSec;
        if (engine.burnTarget >= 1) {
          engine.burnProgress = Math.min(1, engine.burnProgress + step);
        } else {
          engine.burnProgress = Math.max(0, engine.burnProgress - step);
        }

        renderBurnFrame(pw, ph);

        if (engine.burnTarget >= 1 && engine.burnProgress >= 1) {
          engine.activeMode = engine.burnTo;
          engine.burnActive = false;
          engine.burnProgress = 0;
          // Final pure settled paint (guaranteed 0% yellow ember / aura residue)
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, pw, ph);
          ctx.drawImage(getBufferForMode(engine.activeMode), 0, 0);
          engine.lastTime = 0;
          return;
        }

        if (engine.burnTarget <= 0 && engine.burnProgress <= 0) {
          engine.activeMode = engine.burnFrom;
          engine.burnActive = false;
          engine.burnProgress = 0;
          // Final pure settled paint (guaranteed 0% yellow ember / aura residue)
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, pw, ph);
          ctx.drawImage(getBufferForMode(engine.activeMode), 0, 0);
          engine.lastTime = 0;
          return;
        }

        if (!disposed) {
          engine.rafId = requestAnimationFrame(drawFrame);
        }
        return;
      }

      // Branch B: Pure settled base + bidirectional crosshair slide trail (no yellow ring, no yellow aura!)
      const activeBuf = getBufferForMode(engine.activeMode);
      const revealBuf =
        engine.activeMode === 'aura' ? engine.baseBuffer : engine.auraBuffer;

      // Age every trail stamp immediately from its creation frame for silky continuous decay
      const life = REVEAL_CONFIG.trailLifetimeSec;
      const aliveStamps = [];
      for (let i = 0; i < engine.trailPoints.length; i += 1) {
        const pt = engine.trailPoints[i];
        pt.age += dt;
        if (pt.age < life) {
          aliveStamps.push(pt);
        }
      }
      engine.trailPoints = aliveStamps;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, pw, ph);
      if (activeBuf) {
        ctx.drawImage(activeBuf, 0, 0);
      }

      if (aliveStamps.length > 0 && revealBuf && !engine.reducedMotion) {
        // Freshly clear mask buffer each frame: eliminates 8-bit ghosting/smudges completely
        const mCtx = engine.maskBuffer.getContext('2d');
        mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        mCtx.globalCompositeOperation = 'source-over';
        mCtx.clearRect(0, 0, engine.width, engine.height);

        for (let i = 0; i < aliveStamps.length; i += 1) {
          const pt = aliveStamps[i];
          const progress = pt.age / life;
          const remaining = Math.max(0, 1 - progress);
          // Smooth ease-out opacity + gentle radius contraction as trail dissolves
          const alpha = remaining * remaining * 0.96 * pt.strength;
          if (alpha <= 0.004) continue;

          const r = engine.brushRadius * (0.74 + 0.26 * remaining);
          const grad = mCtx.createRadialGradient(pt.x, pt.y, r * 0.08, pt.x, pt.y, r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.45, `rgba(255, 255, 255, ${alpha * 0.84})`);
          grad.addColorStop(0.76, `rgba(255, 255, 255, ${alpha * 0.28})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          mCtx.fillStyle = grad;
          mCtx.beginPath();
          mCtx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          mCtx.fill();
        }

        // True bidirectional alpha dissolve: carve active photo along mask (so snake/gopher vanish smoothly too!)
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.drawImage(engine.maskBuffer, 0, 0);

        // Composite target portrait through soft feathered mask (NO glow/ring/border!)
        const cCtx = engine.compositeBuffer.getContext('2d');
        cCtx.setTransform(1, 0, 0, 1, 0, 0);
        cCtx.globalCompositeOperation = 'source-over';
        cCtx.clearRect(0, 0, pw, ph);
        cCtx.drawImage(revealBuf, 0, 0);
        cCtx.globalCompositeOperation = 'destination-in';
        cCtx.drawImage(engine.maskBuffer, 0, 0);

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(engine.compositeBuffer, 0, 0);

        if (!disposed) {
          engine.rafId = requestAnimationFrame(drawFrame);
        }
      } else {
        // Completely settled — stop RAF loop for 0% idle CPU usage
        engine.lastTime = 0;
      }
    };

    const scheduleFrame = () => {
      if (disposed || engine.rafId !== null) return;
      engine.rafId = requestAnimationFrame(drawFrame);
    };
    engine.scheduleFrame = scheduleFrame;

    const handleResize = () => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      engine.width = rect.width;
      engine.height = rect.height;
      engine.dpr = Math.min(window.devicePixelRatio || 1, 2);
      bakeBuffers();
      if (engine.baseImg?.naturalWidth && engine.auraImg?.naturalWidth) {
        if (engine.rafId !== null) {
          cancelAnimationFrame(engine.rafId);
          engine.rafId = null;
        }
        drawFrame(performance.now());
      } else {
        scheduleFrame();
      }
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(wrapper);

    // Preload both portrait PNGs before fading in the canvas
    let loadedCount = 0;
    const onAssetReady = () => {
      loadedCount += 1;
      if (loadedCount === 2 && !disposed) {
        handleResize();
        setImagesReady(true);
      }
    };

    const baseImg = new Image();
    baseImg.decoding = 'async';
    baseImg.onload = onAssetReady;
    baseImg.onerror = onAssetReady;
    baseImg.src = PROFILE_DATA.defaultPhoto;

    const auraImg = new Image();
    auraImg.decoding = 'async';
    auraImg.onload = onAssetReady;
    auraImg.onerror = onAssetReady;
    auraImg.src = PROFILE_DATA.hoverPhoto;

    engine.baseImg = baseImg;
    engine.auraImg = auraImg;

    const interactionEl = interactionRef?.current || wrapper;

    const toCanvasCoords = (clientX, clientY) => {
      const rect = wrapper.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
        inside:
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom,
      };
    };

    const isInsidePortraitZone = (x, y) => {
      const r = engine.destRectAura || engine.destRectBase;
      if (!r) return false;
      const padX = 28;
      const visibleTopY = r.destY + r.destH * Math.max(0, PORTRAIT_ALIGN.visibleTopRatio - 0.04);
      return (
        x >= r.destX - padX &&
        x <= r.destX + r.destW + padX &&
        y >= visibleTopY &&
        y <= engine.height
      );
    };

    const pushTrailStamp = (x, y, strength = 1) => {
      engine.trailPoints.push({ x, y, age: 0, strength });
      if (engine.trailPoints.length > REVEAL_CONFIG.maxTrailStamps) {
        engine.trailPoints.splice(0, engine.trailPoints.length - REVEAL_CONFIG.maxTrailStamps);
      }
    };

    const recordPointerPath = (x, y) => {
      if (!engine.hasLastPointer) {
        pushTrailStamp(x, y, 0.92);
        engine.lastPointerX = x;
        engine.lastPointerY = y;
        engine.hasLastPointer = true;
        return;
      }

      const dx = x - engine.lastPointerX;
      const dy = y - engine.lastPointerY;
      const dist = Math.hypot(dx, dy);

      if (dist < 4) {
        // Refresh the active head gently without stacking duplicate opaque blobs
        const last = engine.trailPoints[engine.trailPoints.length - 1];
        if (last) {
          last.x = x;
          last.y = y;
          last.age = Math.min(last.age, 0.04);
        }
        return;
      }

      // Interpolate stamps along fast slides so the trail stays silky & unbroken
      const step = REVEAL_CONFIG.stampSpacingPx;
      const count = Math.min(10, Math.floor(dist / step));
      for (let s = 1; s <= count; s += 1) {
        const t = s / Math.max(1, count);
        pushTrailStamp(
          engine.lastPointerX + dx * t,
          engine.lastPointerY + dy * t,
          0.95
        );
      }

      if (count === 0) {
        pushTrailStamp(x, y, 0.92);
      }

      engine.lastPointerX = x;
      engine.lastPointerY = y;
    };

    const onPointerMove = (e) => {
      if (engine.reducedMotion || engine.burnActive) return;
      const pt = toCanvasCoords(e.clientX, e.clientY);
      if (!pt.inside || !isInsidePortraitZone(pt.x, pt.y)) {
        engine.hasLastPointer = false;
        return;
      }
      recordPointerPath(pt.x, pt.y);
      scheduleFrame();
    };

    const onPointerLeave = () => {
      engine.hasLastPointer = false;
      scheduleFrame();
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch' && !engine.reducedMotion && !engine.burnActive) {
        const pt = toCanvasCoords(e.clientX, e.clientY);
        if (isInsidePortraitZone(pt.x, pt.y)) {
          engine.hasLastPointer = false;
          recordPointerPath(pt.x, pt.y);
          scheduleFrame();
        }
      }
    };

    const onPointerUp = (e) => {
      if (e.pointerType === 'touch') {
        engine.hasLastPointer = false;
      }
    };

    interactionEl.addEventListener('pointermove', onPointerMove, { passive: true });
    interactionEl.addEventListener('pointerleave', onPointerLeave);
    interactionEl.addEventListener('pointerdown', onPointerDown, { passive: true });
    interactionEl.addEventListener('pointerup', onPointerUp, { passive: true });

    return () => {
      disposed = true;
      if (engine.rafId !== null) {
        cancelAnimationFrame(engine.rafId);
        engine.rafId = null;
      }
      ro.disconnect();
      interactionEl.removeEventListener('pointermove', onPointerMove);
      interactionEl.removeEventListener('pointerleave', onPointerLeave);
      interactionEl.removeEventListener('pointerdown', onPointerDown);
      interactionEl.removeEventListener('pointerup', onPointerUp);
    };
  }, [interactionRef]);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-full w-full max-w-[1400px] -translate-x-1/2 overflow-visible"
      aria-hidden="true"
    >
      {/* Instant first-paint fallback before dual offscreen buffers decode */}
      {!imagesReady && (
        <img
          src={PROFILE_DATA.defaultPhoto}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-contain object-bottom"
          style={{
            height: 'min(114%, calc(100% + 14%))',
            maxWidth: '98%',
          }}
        />
      )}

      <canvas
        ref={canvasRef}
        className={`block h-full w-full transition-opacity duration-300 ${
          imagesReady ? 'opacity-100' : 'opacity-0'
        }`}
        data-reduced-motion={reducedMotion ? 'true' : 'false'}
      />
    </div>
  );
}
