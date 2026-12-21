import { useEffect, useRef, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';

// Fine-tune dual-portrait alignment here if either PNG changes.
// Both profile-1.png & profile-2.png share a ~2:3 ratio, ~25.2% transparent
// top margin, 99.9% bottom flush edge, and ~50.95% horizontal head center.
const PORTRAIT_ALIGN = {
  heightRatioDesktop: 0.89,
  heightRatioTablet: 0.62,
  heightRatioMobile: 0.56,
  visibleTopRatio: 0.252,
  topClearancePx: 92,
  base: { scale: 1, offsetX: 0, offsetY: 0 },
  aura: { scale: 1, offsetX: 0, offsetY: 0 },
};

const REVEAL_CONFIG = {
  showAuraDurationMs: 4200, // ~4.2s slow organic burn reveal (3–5s)
  showDefaultDurationMs: 4000, // ~4.0s slow organic burn revert back to default
  trailLingerMs: 1350, // smooth organic retraction/burn-close lifespan
  baseTrailRadiusDesktop: 44,
  baseTrailRadiusMobile: 32,
  sampleSpacingPx: 7, // interpolate every 6–8px during fast sweeps
  maxTrailPoints: 180,
  reducedMotionFadeMs: 450,
  // Organic burn front seam widths (normalized noise units)
  burnEdgeHalfWidth: 0.022,
  burnEmberBackWidth: 0.088,
  burnEmberFrontWidth: 0.068,
  // Pre-baked dilation offsets for crisp outer golden rim (#FFD400) & inner edge (#FFF3A3)
  rimOffsetCount: 12,
  rimRadiusPx: 3.1,
  innerEdgeOffsetCount: 8,
  innerEdgeRadiusPx: 1.15,
};

// Deterministic 2D unit-gradient hash for isotropic Perlin noise
function gradHash2(ix, iy, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  const angle = (((n ^ (n >>> 16)) >>> 0) / 4294967296) * Math.PI * 2;
  return [Math.cos(angle), Math.sin(angle)];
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

// Polynomial smooth minimum to blend multi-front waves without hard Voronoi creases
function smin(a, b, k = 0.085) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function perlin2D(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const dx = x - ix;
  const dy = y - iy;
  const fx = fade(dx);
  const fy = fade(dy);

  const g00 = gradHash2(ix, iy, seed);
  const g10 = gradHash2(ix + 1, iy, seed);
  const g01 = gradHash2(ix, iy + 1, seed);
  const g11 = gradHash2(ix + 1, iy + 1, seed);

  const d00 = g00[0] * dx + g00[1] * dy;
  const d10 = g10[0] * (dx - 1) + g10[1] * dy;
  const d01 = g01[0] * dx + g01[1] * (dy - 1);
  const d11 = g11[0] * (dx - 1) + g11[1] * (dy - 1);

  const nx0 = lerp(d00, d10, fx);
  const nx1 = lerp(d01, d11, fx);
  return Math.max(0, Math.min(1, 0.5 + 0.707 * lerp(nx0, nx1, fy)));
}

const OCT_COS = Math.cos(0.64577); // ~37 deg rotation eliminates axis-aligned grid artifacts
const OCT_SIN = Math.sin(0.64577);

function fbm2D(x, y, seed, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let px = x;
  let py = y;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * perlin2D(px, py, seed + i * 37);
    norm += amp;
    const rx = (px * OCT_COS - py * OCT_SIN) * 2.03 + 17.1;
    const ry = (px * OCT_SIN + py * OCT_COS) * 2.03 + 31.7;
    px = rx;
    py = ry;
    amp *= 0.5;
  }
  return sum / norm;
}

// 9 staggered organic ignition fronts covering face, chest, shoulders, outer snake coils & lower edges
const BURN_FRONTS = [
  { x: 0.49, y: 0.25, delay: 0.0, speed: 0.92, p1: 0.4, p2: 1.9, p3: 0.7 }, // Face center
  { x: 0.51, y: 0.48, delay: 0.07, speed: 0.96, p1: 1.2, p2: 0.3, p3: 2.1 }, // Chest
  { x: 0.31, y: 0.39, delay: 0.14, speed: 0.88, p1: 2.1, p2: 1.1, p3: 0.4 }, // Left shoulder
  { x: 0.71, y: 0.37, delay: 0.18, speed: 0.9, p1: 0.8, p2: 2.4, p3: 1.5 }, // Right shoulder / gopher
  { x: 0.16, y: 0.34, delay: 0.26, speed: 0.84, p1: 1.7, p2: 0.9, p3: 2.8 }, // Outer left snake coil
  { x: 0.84, y: 0.46, delay: 0.3, speed: 0.86, p1: 2.6, p2: 1.7, p3: 0.9 }, // Outer right snake coil
  { x: 0.5, y: 0.1, delay: 0.22, speed: 0.82, p1: 0.3, p2: 2.1, p3: 1.1 }, // Hair crown
  { x: 0.3, y: 0.82, delay: 0.36, speed: 0.88, p1: 1.9, p2: 0.5, p3: 2.3 }, // Lower left edge
  { x: 0.72, y: 0.84, delay: 0.4, speed: 0.9, p1: 2.9, p2: 1.4, p3: 0.6 }, // Lower right edge
];

// Precompute multi-front organic burn arrival map once per load/resize
function buildBurnField(bw, bh) {
  const field = new Float32Array(bw * bh);
  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let y = 0; y < bh; y += 1) {
    const v = y / Math.max(1, bh - 1);
    for (let x = 0; x < bw; x += 1) {
      const u = x / Math.max(1, bw - 1);

      // Gentle 2-octave domain warp keeps edges curling smoothly without folding/creasing
      const wx = fbm2D(u * 2.4 + 1.3, v * 2.7 + 0.7, 13, 2) - 0.5;
      const wy = fbm2D(u * 2.4 + 5.7, v * 2.7 + 2.9, 31, 2) - 0.5;
      const noise = fbm2D(u * 3.8 + wx * 0.85, v * 4.2 + wy * 0.85, 79, 4);

      let earliest = 10;
      for (let f = 0; f < BURN_FRONTS.length; f += 1) {
        const front = BURN_FRONTS[f];
        const dx = (u - front.x) * 1.08;
        const dy = (v - front.y) * 1.16;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        // Multi-harmonic sinusoidal contour perturbation so fronts flow organically
        const harmonic =
          0.058 * Math.sin(3 * angle + front.p1) +
          0.036 * Math.sin(5 * angle + front.p2) +
          0.02 * Math.sin(7 * angle + front.p3);

        const arrival =
          front.delay + (dist + harmonic * Math.min(1, dist * 3.4)) / front.speed;
        earliest = f === 0 ? arrival : smin(earliest, arrival, 0.085);
      }

      // Blend smoothly merged ignition waves with isotropic rotated FBM noise
      const val = earliest * 0.66 + noise * 0.34;
      const idx = y * bw + x;
      field[idx] = val;
      if (val < minVal) minVal = val;
      if (val > maxVal) maxVal = val;
    }
  }

  // Normalize strictly to [0.06, 0.94] so p=0 is 100% default and p=1 is 100% alternate
  const span = Math.max(0.0001, maxVal - minVal);
  for (let i = 0; i < field.length; i += 1) {
    field[i] = 0.06 + ((field[i] - minVal) / span) * 0.88;
  }

  return field;
}

function computeDestRect(img, width, height, layerAlign) {
  const naturalRatio = img.naturalWidth / img.naturalHeight;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const targetRatio = isMobile
    ? PORTRAIT_ALIGN.heightRatioMobile
    : isTablet
    ? PORTRAIT_ALIGN.heightRatioTablet
    : PORTRAIT_ALIGN.heightRatioDesktop;

  const targetVisibleH = Math.min(
    height * targetRatio,
    Math.max(240, height - PORTRAIT_ALIGN.topClearancePx)
  );
  const rawHFromHeight = targetVisibleH / (1 - PORTRAIT_ALIGN.visibleTopRatio);

  // Give generous width so wide snake coils in profile-2.png never clip at shoulders
  const maxAllowedWidth = isMobile
    ? Math.min(width * 0.98, 430)
    : isTablet
    ? Math.min(width * 0.86, 620)
    : Math.min(width * 0.72, 760);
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

// Compute tapered ribbon radius at point age, with easeInQuad burn-close retraction past 25% lifespan
function getTrailRadius(ageMs, baseRadius) {
  const u = ageMs / REVEAL_CONFIG.trailLingerMs;
  if (u >= 1) return 0;
  if (u <= 0.25) return baseRadius;
  const t = (u - 0.25) / 0.75;
  return baseRadius * (1 - t * t);
}

// Draw a fluid, organic, wave-modulated ribbon into an opaque white mask canvas (zero internal seams!)
function drawOrganicTrailMask(mCtx, points, baseRadius, timeSec) {
  if (points.length === 0) return { closingEnergy: 0 };

  let maxClosingEnergy = 0;

  mCtx.fillStyle = '#FFFFFF';
  mCtx.beginPath();

  const len = points.length;
  for (let i = 0; i < len; i += 1) {
    const pt = points[i];
    const rBase = getTrailRadius(pt.ageMs, baseRadius);
    if (rBase <= 0.6) continue;

    const u = pt.ageMs / REVEAL_CONFIG.trailLingerMs;
    if (u > 0.52) {
      // Gentle amber ember pulse right before trailing tip burns closed
      const closePulse = Math.sin(((u - 0.52) / 0.48) * Math.PI);
      if (closePulse > maxClosingEnergy) maxClosingEnergy = closePulse;
    }

    // Taper newest head subtly like a sleek comet brush tip
    const headFactor = len > 4 && i === len - 1 ? 0.92 : 1;
    const wave =
      1 +
      0.13 * Math.sin(pt.seed * 1.15 + timeSec * 4.8) +
      0.08 * Math.sin(pt.seed * 2.35 - timeSec * 3.4);
    const r = Math.max(0.8, rBase * headFactor * wave);

    // Build organic 10-sided wave-perturbed blob so merged stroke feels like living flame
    const sides = 10;
    const pPrev = points[Math.max(0, i - 1)];
    const pNext = points[Math.min(len - 1, i + 1)];
    const vx = pNext.x - pPrev.x;
    const vy = pNext.y - pPrev.y;
    const vLen = Math.hypot(vx, vy);
    const stretch = vLen > 1 ? Math.min(1.42, 1 + vLen * 0.024) : 1;
    const moveAngle = vLen > 1 ? Math.atan2(vy, vx) : 0;
    const cosA = Math.cos(moveAngle);
    const sinA = Math.sin(moveAngle);

    for (let s = 0; s <= sides; s += 1) {
      const a = (s / sides) * Math.PI * 2;
      const edgeWave =
        1 +
        0.1 * Math.sin(3 * a + pt.seed * 0.9 + timeSec * 4.2) +
        0.06 * Math.cos(5 * a - pt.seed * 0.7 - timeSec * 3.1);
      const lx = Math.cos(a) * r * stretch * edgeWave;
      const ly = Math.sin(a) * r * edgeWave;
      const px = pt.x + lx * cosA - ly * sinA;
      const py = pt.y + lx * sinA + ly * cosA;
      if (s === 0) mCtx.moveTo(px, py);
      else mCtx.lineTo(px, py);
    }
    mCtx.closePath();

    // Smoothly bridge consecutive points with a tapered quad so fast sweeps are always continuous
    if (i > 0) {
      const prev = points[i - 1];
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      if (dist > 0.8 && dist < 140) {
        const prevR = Math.max(
          0.8,
          getTrailRadius(prev.ageMs, baseRadius) *
            (1 + 0.1 * Math.sin(prev.seed * 1.15 + timeSec * 4.8))
        );
        const nx = -(pt.y - prev.y) / dist;
        const ny = (pt.x - prev.x) / dist;
        mCtx.moveTo(prev.x + nx * prevR, prev.y + ny * prevR);
        mCtx.lineTo(pt.x + nx * r, pt.y + ny * r);
        mCtx.lineTo(pt.x - nx * r, pt.y - ny * r);
        mCtx.lineTo(prev.x - nx * prevR, prev.y - ny * prevR);
        mCtx.closePath();
      }
    }
  }

  mCtx.fill('nonzero');
  return { closingEnergy: maxClosingEnergy };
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

  const engineRef = useRef({
    baseImg: null,
    auraImg: null,
    baseBuffer: null,
    auraBuffer: null,
    silhouetteBuffer: null,
    maskBuffer: null,
    rimBuffer: null,
    innerEdgeBuffer: null,
    glowBuffer: null, // 1x CSS res for fast Safari-safe warm amber shadow blur
    compositeBuffer: null,
    burnMaskBuffer: null,
    burnEmberBuffer: null,
    burnLayerBuffer: null,
    burnMaskImageData: null,
    burnEmberImageData: null,
    burnField: null,
    burnBox: null,
    width: 0,
    height: 0,
    dpr: 1,
    destRectBase: null,
    destRectAura: null,
    // Fluid crosshair trail state
    trailPoints: [],
    lastPointerX: 0,
    lastPointerY: 0,
    hasLastPointer: false,
    seedCounter: 0,
    // Slow bidirectional burn progress (0 = 100% default, 1 = 100% aura)
    burnProgress: isFullReveal ? 1 : 0,
    burnTarget: isFullReveal ? 1 : 0,
    rafId: null,
    lastTime: 0,
    reducedMotion: false,
    scheduleFrame: null,
  });

  // Track prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => {
      setReducedMotion(e.matches);
      engineRef.current.reducedMotion = e.matches;
      if (e.matches) {
        engineRef.current.trailPoints = [];
        engineRef.current.hasLastPointer = false;
      }
      engineRef.current.scheduleFrame?.();
    };
    engineRef.current.reducedMotion = mq.matches;
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Reverse/continue smoothly from exact current burnProgress whenever button toggles
  useEffect(() => {
    const engine = engineRef.current;
    const nextTarget = isFullReveal ? 1 : 0;
    if (nextTarget !== engine.burnTarget) {
      engine.burnTarget = nextTarget;
      // Clear lingering pointer ribbon so burn wave reads cleanly
      engine.trailPoints = [];
      engine.hasLastPointer = false;
      engine.lastTime = 0;
      engine.scheduleFrame?.();
    }
  }, [isFullReveal]);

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
    engine.rimBuffer = createOffscreen();
    engine.innerEdgeBuffer = createOffscreen();
    engine.glowBuffer = createOffscreen();
    engine.compositeBuffer = createOffscreen();
    engine.burnMaskBuffer = createOffscreen();
    engine.burnEmberBuffer = createOffscreen();
    engine.burnLayerBuffer = createOffscreen();

    const bakeBuffers = () => {
      const { width, height, dpr, baseImg, auraImg } = engine;
      if (!width || !height || !baseImg?.naturalWidth || !auraImg?.naturalWidth) {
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
        engine.rimBuffer,
        engine.innerEdgeBuffer,
        engine.compositeBuffer,
        engine.burnLayerBuffer,
      ]) {
        buf.width = pw;
        buf.height = ph;
      }

      // Soft outer amber halo stays 1x CSS size (4× faster blur, zero Safari ctx.filter dependency)
      engine.glowBuffer.width = Math.max(1, Math.round(width));
      engine.glowBuffer.height = Math.max(1, Math.round(height));

      // Default portrait (profile-1.png)
      const baseRect = computeDestRect(baseImg, width, height, PORTRAIT_ALIGN.base);
      engine.destRectBase = baseRect;
      const bCtx = engine.baseBuffer.getContext('2d');
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bCtx.clearRect(0, 0, width, height);
      bCtx.imageSmoothingEnabled = true;
      bCtx.imageSmoothingQuality = 'high';
      bCtx.drawImage(baseImg, baseRect.destX, baseRect.destY, baseRect.destW, baseRect.destH);

      // Alternate portrait (profile-2.png with Python snake & blue Golang mascot)
      const auraRect = computeDestRect(auraImg, width, height, PORTRAIT_ALIGN.aura);
      engine.destRectAura = auraRect;
      const aCtx = engine.auraBuffer.getContext('2d');
      aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      aCtx.clearRect(0, 0, width, height);
      aCtx.imageSmoothingEnabled = true;
      aCtx.imageSmoothingQuality = 'high';
      aCtx.drawImage(auraImg, auraRect.destX, auraRect.destY, auraRect.destW, auraRect.destH);

      // Combined alpha silhouette so burn embers stay neatly attached to both portraits
      const sCtx = engine.silhouetteBuffer.getContext('2d');
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sCtx.clearRect(0, 0, width, height);
      sCtx.drawImage(baseImg, baseRect.destX, baseRect.destY, baseRect.destW, baseRect.destH);
      sCtx.drawImage(auraImg, auraRect.destX, auraRect.destY, auraRect.destW, auraRect.destH);

      // Tight visible bounding box for crisp, fast multi-front organic burn map
      const left = Math.max(0, Math.floor(Math.min(baseRect.destX, auraRect.destX) - 12));
      const right = Math.min(
        width,
        Math.ceil(Math.max(baseRect.destX + baseRect.destW, auraRect.destX + auraRect.destW) + 12)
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

      const scaleFactor = Math.min(0.76, 380 / boxW, 460 / boxH);
      const bw = Math.max(160, Math.round(boxW * scaleFactor));
      const bh = Math.max(180, Math.round(boxH * scaleFactor));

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

    // Draw the 3-layer luminous golden-yellow burn rim around the MERGED maskBuffer (zero internal seams!)
    const renderMergedTrailBurnEdge = (pw, ph, closingEnergy) => {
      const { width, height, dpr, maskBuffer, rimBuffer, innerEdgeBuffer, glowBuffer } = engine;
      const pulseBoost = 1 + closingEnergy * 0.34;

      // Layer 1: Outer Warm Ember Halo (rgba(255, 175, 0, 0.55) @ blur 24 + rgba(255, 212, 0, 0.80) @ blur 10)
      const gCtx = glowBuffer.getContext('2d');
      gCtx.setTransform(1, 0, 0, 1, 0, 0);
      gCtx.globalCompositeOperation = 'source-over';
      gCtx.clearRect(0, 0, glowBuffer.width, glowBuffer.height);

      gCtx.save();
      gCtx.shadowColor = 'rgba(255, 175, 0, 0.55)';
      gCtx.shadowBlur = 24;
      gCtx.drawImage(maskBuffer, 0, 0, glowBuffer.width, glowBuffer.height);
      gCtx.restore();

      gCtx.save();
      gCtx.shadowColor = 'rgba(255, 212, 0, 0.80)';
      gCtx.shadowBlur = 10;
      gCtx.drawImage(maskBuffer, 0, 0, glowBuffer.width, glowBuffer.height);
      gCtx.restore();

      // Carve inside of merged mask so glow radiates cleanly OUTWARD from the burn edge
      gCtx.globalCompositeOperation = 'destination-out';
      gCtx.drawImage(maskBuffer, 0, 0, glowBuffer.width, glowBuffer.height);
      gCtx.globalCompositeOperation = 'source-over';

      // Layer 2: Main Golden Burn Rim (#FFD400 dilated ~3.1px outward via 12 radial offsets)
      const rCtx = rimBuffer.getContext('2d');
      rCtx.setTransform(1, 0, 0, 1, 0, 0);
      rCtx.globalCompositeOperation = 'source-over';
      rCtx.clearRect(0, 0, pw, ph);

      rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const nRim = REVEAL_CONFIG.rimOffsetCount;
      const rRim = REVEAL_CONFIG.rimRadiusPx;
      for (let k = 0; k < nRim; k += 1) {
        const ang = (k / nRim) * Math.PI * 2;
        rCtx.drawImage(
          maskBuffer,
          Math.cos(ang) * rRim,
          Math.sin(ang) * rRim,
          width,
          height
        );
      }
      rCtx.setTransform(1, 0, 0, 1, 0, 0);
      rCtx.globalCompositeOperation = 'source-in';
      rCtx.fillStyle = '#FFD400';
      rCtx.fillRect(0, 0, pw, ph);
      rCtx.globalCompositeOperation = 'destination-out';
      rCtx.drawImage(maskBuffer, 0, 0);
      rCtx.globalCompositeOperation = 'source-over';

      // Layer 3: Hot Pale-Gold Inner Edge (#FFF3A3 razor-thin ~1px right along cut line)
      const eCtx = innerEdgeBuffer.getContext('2d');
      eCtx.setTransform(1, 0, 0, 1, 0, 0);
      eCtx.globalCompositeOperation = 'source-over';
      eCtx.clearRect(0, 0, pw, ph);

      eCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const nInner = REVEAL_CONFIG.innerEdgeOffsetCount;
      const rInner = REVEAL_CONFIG.innerEdgeRadiusPx;
      for (let k = 0; k < nInner; k += 1) {
        const ang = (k / nInner) * Math.PI * 2;
        eCtx.drawImage(
          maskBuffer,
          Math.cos(ang) * rInner,
          Math.sin(ang) * rInner,
          width,
          height
        );
      }
      eCtx.setTransform(1, 0, 0, 1, 0, 0);
      eCtx.globalCompositeOperation = 'source-in';
      eCtx.fillStyle = '#FFF3A3';
      eCtx.fillRect(0, 0, pw, ph);
      eCtx.globalCompositeOperation = 'destination-out';
      eCtx.drawImage(maskBuffer, 0, 0);
      eCtx.globalCompositeOperation = 'source-over';

      // Clip all 3 fiery edge layers strictly to portrait silhouette so empty sky stays clean
      const lCtx = engine.burnLayerBuffer.getContext('2d');
      lCtx.setTransform(1, 0, 0, 1, 0, 0);
      lCtx.globalCompositeOperation = 'source-over';
      lCtx.clearRect(0, 0, pw, ph);
      lCtx.drawImage(engine.silhouetteBuffer, 0, 0);

      lCtx.globalCompositeOperation = 'source-in';
      lCtx.drawImage(glowBuffer, 0, 0, pw, ph);
      lCtx.drawImage(rimBuffer, 0, 0);
      lCtx.drawImage(innerEdgeBuffer, 0, 0);
      lCtx.globalCompositeOperation = 'source-over';

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = Math.min(1, 0.96 * pulseBoost);
      ctx.drawImage(engine.burnLayerBuffer, 0, 0);

      // Subtle glowing pulse right as the ribbon burns closed
      if (closingEnergy > 0.05) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.24 * closingEnergy;
        ctx.drawImage(engine.burnLayerBuffer, 0, 0);
      }
      ctx.restore();
    };

    const renderBurnTransition = (pw, ph) => {
      const box = engine.burnBox;
      const field = engine.burnField;
      if (!box || !field) return;

      const p = engine.burnProgress;
      const { bw, bh } = box;

      // Keep radiant golden-yellow burn rim glowing throughout the entire transition;
      // gently fade to 0 in the very start [0..0.05] and final 10% [0.90..1.00]
      const emberEnv = smoothstep(0.0, 0.05, p) * smoothstep(1.0, 0.9, p);

      const maskPixels = engine.burnMaskImageData.data;
      const emberPixels = engine.burnEmberImageData.data;
      const edge = REVEAL_CONFIG.burnEdgeHalfWidth;
      const backW = REVEAL_CONFIG.burnEmberBackWidth;
      const frontW = REVEAL_CONFIG.burnEmberFrontWidth;

      for (let i = 0; i < field.length; i += 1) {
        const d = field[i] - p;
        const pIdx = i * 4;

        // Aura portrait mask (1 = revealed aura, 0 = default portrait)
        let auraAlpha;
        if (d <= -edge) auraAlpha = 255;
        else if (d >= edge) auraAlpha = 0;
        else auraAlpha = Math.round((1 - smoothstep(-edge, edge, d)) * 255);

        maskPixels[pIdx] = 255;
        maskPixels[pIdx + 1] = 255;
        maskPixels[pIdx + 2] = 255;
        maskPixels[pIdx + 3] = auraAlpha;

        // Multi-band golden-yellow -> amber -> pale-gold ember perimeter along moving wave
        if (emberEnv > 0.002 && d > -backW && d < frontW) {
          let r = 0;
          let g = 0;
          let b = 0;
          let a = 0;

          if (d >= -0.014 && d <= 0.014) {
            // Hot pale-gold (#FFF3A3) -> crisp electric gold (#FFD400) right along burn seam
            const coreT = 1 - Math.abs(d) / 0.014;
            r = 255;
            g = Math.round(lerp(212, 243, coreT));
            b = Math.round(lerp(0, 163, coreT));
            a = Math.round((0.92 + 0.08 * coreT) * emberEnv * 255);
          } else if (d < -0.014) {
            // Warm amber inner glow trailing into the revealed portrait
            const t = (-d - 0.014) / (backW - 0.014);
            const falloff = Math.pow(1 - t, 1.5);
            r = Math.round(lerp(255, 224, t));
            g = Math.round(lerp(202, 108, t));
            b = Math.round(lerp(8, 0, t));
            a = Math.round(falloff * 0.88 * emberEnv * 255);
          } else {
            // Leading golden-amber flame glow -> subtle toasted seam on unburned edge
            const t = (d - 0.014) / (frontW - 0.014);
            if (t < 0.62) {
              const hotT = t / 0.62;
              r = Math.round(lerp(255, 232, hotT));
              g = Math.round(lerp(196, 88, hotT));
              b = Math.round(lerp(0, 6, hotT));
              a = Math.round((1 - hotT * 0.45) * 0.86 * emberEnv * 255);
            } else {
              const charT = (t - 0.62) / 0.38;
              r = Math.round(lerp(110, 38, charT));
              g = Math.round(lerp(42, 14, charT));
              b = Math.round(lerp(6, 4, charT));
              a = Math.round(Math.pow(1 - charT, 1.4) * 0.48 * emberEnv * 255);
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

      engine.burnMaskBuffer.getContext('2d').putImageData(engine.burnMaskImageData, 0, 0);
      engine.burnEmberBuffer.getContext('2d').putImageData(engine.burnEmberImageData, 0, 0);

      const { dpr } = engine;

      // 1) Draw base portrait (default) with burning holes carved out cleanly
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, pw, ph);
      ctx.drawImage(engine.baseBuffer, 0, 0);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(engine.burnMaskBuffer, box.x, box.y, box.w, box.h);

      // 2) Composite aura portrait inside matching organic fronts
      const cCtx = engine.compositeBuffer.getContext('2d');
      cCtx.setTransform(1, 0, 0, 1, 0, 0);
      cCtx.globalCompositeOperation = 'source-over';
      cCtx.clearRect(0, 0, pw, ph);
      cCtx.drawImage(engine.auraBuffer, 0, 0);
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cCtx.globalCompositeOperation = 'destination-in';
      cCtx.imageSmoothingEnabled = true;
      cCtx.imageSmoothingQuality = 'high';
      cCtx.drawImage(engine.burnMaskBuffer, box.x, box.y, box.w, box.h);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(engine.compositeBuffer, 0, 0);

      // 3) Luminous golden ember glow strictly hugs portrait silhouette (fades cleanly to 0 at 0.90 -> 1.0)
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
        // Subtle radiant bloom during active burn only
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.3 * emberEnv;
        ctx.drawImage(engine.burnLayerBuffer, 0, 0);
        ctx.restore();
      }
    };

    const drawFrame = (timestamp) => {
      engine.rafId = null;
      if (disposed || !engine.width || !engine.height) return;

      const dtMs = engine.lastTime
        ? Math.min(50, Math.max(1, timestamp - engine.lastTime))
        : 16.67;
      engine.lastTime = timestamp;
      const timeSec = timestamp * 0.001;

      const { width, height, dpr } = engine;
      const pw = Math.round(width * dpr);
      const ph = Math.round(height * dpr);

      // Step burn progress smoothly forward (~4.2s) or backward (~4.0s)
      const isTransitioning = Math.abs(engine.burnTarget - engine.burnProgress) > 0.0005;
      if (isTransitioning) {
        const dur = engine.reducedMotion
          ? REVEAL_CONFIG.reducedMotionFadeMs
          : engine.burnTarget > engine.burnProgress
          ? REVEAL_CONFIG.showAuraDurationMs
          : REVEAL_CONFIG.showDefaultDurationMs;
        const delta = dtMs / dur;
        if (engine.burnTarget > engine.burnProgress) {
          engine.burnProgress = Math.min(engine.burnTarget, engine.burnProgress + delta);
        } else {
          engine.burnProgress = Math.max(engine.burnTarget, engine.burnProgress - delta);
        }
      }

      // Reduced motion fallback: gentle crossfade
      if (engine.reducedMotion) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, pw, ph);
        if (engine.burnProgress < 0.999) {
          ctx.globalAlpha = 1 - engine.burnProgress;
          ctx.drawImage(engine.baseBuffer, 0, 0);
        }
        if (engine.burnProgress > 0.001) {
          ctx.globalAlpha = engine.burnProgress;
          ctx.drawImage(engine.auraBuffer, 0, 0);
        }
        ctx.globalAlpha = 1;
        if (isTransitioning && !disposed) {
          engine.rafId = requestAnimationFrame(drawFrame);
        } else {
          engine.lastTime = 0;
        }
        return;
      }

      // Branch A: Multi-front organic burn transition active (0 < burnProgress < 1)
      if (engine.burnProgress > 0.0005 && engine.burnProgress < 0.9995) {
        renderBurnTransition(pw, ph);
        if (!disposed) {
          engine.rafId = requestAnimationFrame(drawFrame);
        }
        return;
      }

      // Branch B: Settled cleanly at 0 (Default) or 1 (Aura) + fluid organic golden burn ribbon trail
      const isAuraSettled = engine.burnProgress >= 0.9995;
      const activeBuf = isAuraSettled ? engine.auraBuffer : engine.baseBuffer;
      const revealBuf = isAuraSettled ? engine.baseBuffer : engine.auraBuffer;

      // Age trail points smoothly (retire once older than trailLingerMs = 1350ms)
      const alive = [];
      for (let i = 0; i < engine.trailPoints.length; i += 1) {
        const pt = engine.trailPoints[i];
        pt.ageMs += dtMs;
        if (pt.ageMs < REVEAL_CONFIG.trailLingerMs) {
          alive.push(pt);
        }
      }
      engine.trailPoints = alive;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, pw, ph);
      if (activeBuf) {
        ctx.drawImage(activeBuf, 0, 0);
      }

      if (alive.length > 0 && revealBuf) {
        const baseRadius =
          width < 768
            ? REVEAL_CONFIG.baseTrailRadiusMobile
            : REVEAL_CONFIG.baseTrailRadiusDesktop;

        // 1) Paint merged organic ribbon onto fresh maskBuffer (no internal overlapping seams!)
        const mCtx = engine.maskBuffer.getContext('2d');
        mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        mCtx.globalCompositeOperation = 'source-over';
        mCtx.clearRect(0, 0, width, height);

        const { closingEnergy } = drawOrganicTrailMask(mCtx, alive, baseRadius, timeSec);

        // 2) Carve active portrait cleanly where organic ribbon reveals the alternate portrait
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.drawImage(engine.maskBuffer, 0, 0);

        // 3) Composite alternate portrait strictly through the merged ribbon mask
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

        // 4) Render 3-layer golden-yellow burn edge outward from the MERGED ribbon boundary
        renderMergedTrailBurnEdge(pw, ph, closingEnergy);

        if (!disposed) {
          engine.rafId = requestAnimationFrame(drawFrame);
        }
      } else {
        // Completely idle — pause RAF loop for 0% CPU consumption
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

    const pushTrailPoint = (x, y) => {
      engine.seedCounter += 1;
      engine.trailPoints.push({ x, y, ageMs: 0, seed: engine.seedCounter });
      if (engine.trailPoints.length > REVEAL_CONFIG.maxTrailPoints) {
        engine.trailPoints.splice(0, engine.trailPoints.length - REVEAL_CONFIG.maxTrailPoints);
      }
    };

    const recordPointerPath = (x, y) => {
      if (!engine.hasLastPointer) {
        pushTrailPoint(x, y);
        engine.lastPointerX = x;
        engine.lastPointerY = y;
        engine.hasLastPointer = true;
        return;
      }

      const dx = x - engine.lastPointerX;
      const dy = y - engine.lastPointerY;
      const dist = Math.hypot(dx, dy);

      if (dist < 2.5) return;

      // Interpolate every 7px during fast sweeps so the ribbon stays sleek & continuous
      const step = REVEAL_CONFIG.sampleSpacingPx;
      const count = Math.min(24, Math.floor(dist / step));
      for (let s = 1; s <= count; s += 1) {
        const t = s / Math.max(1, count);
        pushTrailPoint(engine.lastPointerX + dx * t, engine.lastPointerY + dy * t);
      }
      if (count === 0) pushTrailPoint(x, y);

      engine.lastPointerX = x;
      engine.lastPointerY = y;
    };

    const onPointerMove = (e) => {
      const isBurnRunning = engine.burnProgress > 0.001 && engine.burnProgress < 0.999;
      if (engine.reducedMotion || isBurnRunning) return;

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
      const isBurnRunning = engine.burnProgress > 0.001 && engine.burnProgress < 0.999;
      if (e.pointerType === 'touch' && !engine.reducedMotion && !isBurnRunning) {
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
