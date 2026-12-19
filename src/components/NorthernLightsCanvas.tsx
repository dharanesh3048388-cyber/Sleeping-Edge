import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  decay: number;
  color: string;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  decay: number;
  sparkles: { x: number; y: number; alpha: number; size: number }[];
  natural: boolean;
}

export const NorthernLightsCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    // Render the decorative sky at a capped device-pixel ratio so fine stars,
    // comet trails and aurora edges stay crisp on high-density displays without
    // allowing an unbounded canvas allocation on very high-DPI screens.
    let pixelRatio = 1;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resizeCanvas();

    const handleResize = () => {
      if (!canvas) return;
      resizeCanvas();
    };
    window.addEventListener('resize', handleResize);

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = mediaQuery.matches;

    // Starfield
    const starCount = Math.floor((width * height) / 8000);
    const stars: { x: number; y: number; r: number; alpha: number; speed: number }[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        r: Math.random() * 1.2 + 0.3,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.02 + 0.005,
      });
    }

    // Comets and pointer tracking
    // Caps how many natural shooting stars may share the sky. Three keeps the
    // ~1/second cadence visible without multiplying per-frame streak and
    // sparkle drawing beyond what the aurora already costs.
    const MAX_NATURAL_COMETS = 3;
    const comets: Comet[] = [];
    const particles: Particle[] = [];
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerTime = performance.now();

    const spawnComet = (
      startX: number,
      startY: number,
      targetVx?: number,
      targetVy?: number,
      natural = false
    ) => {
      const angle = targetVx !== undefined && targetVy !== undefined
        ? Math.atan2(targetVy, targetVx)
        : (Math.PI / 4) + (Math.random() * 0.4 - 0.2); // ~45 deg downward streak
      const speed = Math.random() * 6 + 7;

      comets.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: Math.random() * 70 + 60,
        alpha: 0.95,
        decay: 0.012 + Math.random() * 0.008,
        sparkles: [],
        natural
      });
    };

    // Frequent, single natural shooting stars entering from any viewport edge.
    let nextNaturalCometTime = performance.now() + 1800;
    const spawnNaturalComet = () => {
      const edge = Math.floor(Math.random() * 4);
      const startX = edge === 0 ? Math.random() * width : edge === 1 ? width : edge === 2 ? Math.random() * width : 0;
      const startY = edge === 0 ? 0 : edge === 1 ? Math.random() * height : edge === 2 ? height : Math.random() * height;
      const targetX = width * (0.15 + Math.random() * 0.7);
      const targetY = height * (0.12 + Math.random() * 0.7);
      spawnComet(startX, startY, targetX - startX, targetY - startY, true);
    };
    let lastCometFrameTime = performance.now();

    // Pointer move listener
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const now = performance.now();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const dt = Math.max(1, now - lastPointerTime);
      const dx = clientX - lastPointerX;
      const dy = clientY - lastPointerY;
      const speed = Math.sqrt(dx * dx + dy * dy) / dt;

      // When cursor moves deliberately, create soft star dust & spawn occasional comet
      if (speed > 1.2 && Math.random() < 0.25) {
        spawnComet(clientX, clientY, dx * 0.4 + 4, dy * 0.4 + 4);
      }

      // Star dust particle trail
      if (Math.random() < 0.6) {
        particles.push({
          x: clientX + (Math.random() * 12 - 6),
          y: clientY + (Math.random() * 12 - 6),
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 - 0.2,
          size: Math.random() * 2 + 1,
          alpha: 0.8,
          maxAlpha: 0.8,
          decay: 0.02 + Math.random() * 0.02,
          color: Math.random() > 0.4 ? '#1ee6a8' : '#38bdf8'
        });
      }

      lastPointerX = clientX;
      lastPointerY = clientY;
      lastPointerTime = now;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    // Multi-layer Aurora simulation
    // We render 3 volumetric curtain waves that shift organically
    let time = 0;

    const render = (now: number) => {
      const frameScale = Math.min(Math.max((now - lastCometFrameTime) / 16.67, 0.5), 2);
      lastCometFrameTime = now;
      if (!prefersReducedMotion) {
        time += 0.004 * frameScale;
      }

      // Roughly one natural shooting star per second, from any viewport edge.
      //
      // The previous gate was comets.length === 0, which capped the sky at one
      // star and made the interval misleading: a new one could not appear until
      // the last had fully faded, and a comet lives about a second. Pointer
      // comets counted toward that same gate, so moving the mouse starved the
      // natural ones entirely. Naturals are now counted separately and several
      // may be in flight at once.
      const naturalCometsInFlight = comets.reduce((n, c) => (c.natural ? n + 1 : n), 0);
      if (
        !prefersReducedMotion &&
        naturalCometsInFlight < MAX_NATURAL_COMETS &&
        now >= nextNaturalCometTime
      ) {
        spawnNaturalComet();
        nextNaturalCometTime = now + (Math.random() * 500 + 750);
      }

      // Clear with deep space obsidian gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#040609');
      bgGrad.addColorStop(0.4, '#070c14');
      bgGrad.addColorStop(0.8, '#060a12');
      bgGrad.addColorStop(1, '#05070c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 1. Draw twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.alpha += Math.sin(now * star.speed + i) * 0.005;
        }
        const currentAlpha = Math.max(0.1, Math.min(0.9, star.alpha));
        ctx.fillStyle = `rgba(226, 232, 240, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Add a restrained atmospheric bloom behind the curtains. The broad,
      // overlapping light fields give the sky depth without obscuring the
      // headline or turning the background into a flat neon band.
      const auroraBloom = ctx.createRadialGradient(
        width * 0.5, height * 0.29, 0,
        width * 0.5, height * 0.29, width * 0.72
      );
      auroraBloom.addColorStop(0, 'rgba(16, 185, 129, 0.13)');
      auroraBloom.addColorStop(0.38, 'rgba(20, 184, 166, 0.075)');
      auroraBloom.addColorStop(0.72, 'rgba(14, 165, 233, 0.025)');
      auroraBloom.addColorStop(1, 'rgba(4, 6, 9, 0)');
      ctx.fillStyle = auroraBloom;
      ctx.fillRect(0, 0, width, height);

      const sideGlow = ctx.createRadialGradient(
        width * 0.82, height * 0.34, 0,
        width * 0.82, height * 0.34, width * 0.34
      );
      sideGlow.addColorStop(0, 'rgba(45, 212, 191, 0.07)');
      sideGlow.addColorStop(1, 'rgba(45, 212, 191, 0)');
      ctx.fillStyle = sideGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. Draw Aurora Borealis volumetric curtains
      // Layer 1: Ethereal emerald-cyan deep curtain
      drawAuroraCurtain(
        ctx,
        width,
        height,
        time,
        0.28, // height ratio
        'rgba(30, 230, 168, 0.22)', // emerald
        'rgba(45, 212, 191, 0.16)', // teal
        'rgba(14, 165, 233, 0.08)', // sky blue
        120, // vertical ray length
        1.0
      );

      // Layer 2: Vivid luminous primary green curtain
      drawAuroraCurtain(
        ctx,
        width,
        height,
        time * 1.25 + 2.1,
        0.36,
        'rgba(34, 197, 94, 0.26)',
        'rgba(30, 230, 168, 0.28)',
        'rgba(168, 85, 247, 0.12)', // subtle violet crown
        180,
        1.4
      );

      // Layer 3: Soft low-atmosphere shimmer curtain
      drawAuroraCurtain(
        ctx,
        width,
        height,
        time * 0.75 + 4.8,
        0.45,
        'rgba(45, 212, 191, 0.18)',
        'rgba(16, 185, 129, 0.15)',
        'rgba(56, 189, 248, 0.05)',
        140,
        0.8
      );

      // 3. Update & render shooting star comets
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx * frameScale;
        c.y += c.vy * frameScale;
        c.alpha -= c.decay * frameScale;

        // Leave tiny trail sparkles
        if (Math.random() < 0.4 && c.alpha > 0.2) {
          c.sparkles.push({
            x: c.x - c.vx * 0.2 + (Math.random() * 4 - 2),
            y: c.y - c.vy * 0.2 + (Math.random() * 4 - 2),
            alpha: c.alpha * 0.8,
            size: Math.random() * 1.5 + 0.8
          });
        }

        // Draw comet head & streak
        const grad = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * (c.length / 10), c.y - c.vy * (c.length / 10));
        grad.addColorStop(0, `rgba(255, 255, 255, ${c.alpha})`);
        grad.addColorStop(0.2, `rgba(167, 243, 208, ${c.alpha * 0.8})`);
        grad.addColorStop(1, `rgba(30, 230, 168, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(c.x - c.vx * (c.length / 10), c.y - c.vy * (c.length / 10));
        ctx.stroke();

        // Draw comet sparkles
        for (let j = c.sparkles.length - 1; j >= 0; j--) {
          const sp = c.sparkles[j];
          sp.alpha -= 0.03 * frameScale;
          if (sp.alpha <= 0) {
            c.sparkles.splice(j, 1);
            continue;
          }
          ctx.fillStyle = `rgba(255, 255, 255, ${sp.alpha})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }

        if (c.alpha <= 0 || c.x > width + 100 || c.y > height + 100) {
          comets.splice(i, 1);
        }
      }

      // 4. Update & render cursor star dust particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="dark-background-canvas"
      className="fixed inset-0 pointer-events-none z-0 block w-full h-full"
      aria-hidden="true"
    />
  );
};

/**
 * Procedural volumetric aurora curtain with sinusoidal harmonic undulation and vertical rays
 */
// A single ray is a fixed radial falloff, so it is rendered once into an
// offscreen canvas and then stamped with a transform per ray. Creating the
// gradient inside the draw loop instead cost 42 createRadialGradient calls per
// frame across the three curtains, which measured 19.6fps and 68 long tasks on
// a 4x-throttled CPU against 22.7fps and 27 before the rays were changed.
let raySprite: HTMLCanvasElement | null = null;

function getRaySprite(): HTMLCanvasElement {
  if (raySprite) return raySprite;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (g) {
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(150, 255, 219, 1)');
    grad.addColorStop(0.3, 'rgba(30, 230, 168, 0.6)');
    grad.addColorStop(0.65, 'rgba(45, 212, 191, 0.24)');
    grad.addColorStop(1, 'rgba(45, 212, 191, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  }
  raySprite = c;
  return c;
}

function drawAuroraCurtain(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  heightRatio: number,
  colorBottom: string,
  colorMid: string,
  colorTop: string,
  curtainHeight: number,
  waveScale: number
) {
  const baseY = height * heightRatio;
  const segments = 45;
  const step = width / segments;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Height of the curtain's lower edge at any x. Defined once so the rays below
  // can sit on exactly the same curve the curtain is drawn from.
  const waveY = (x: number) =>
    baseY +
    Math.sin(x * 0.0025 + time * 1.2) * 55 * waveScale +
    Math.cos(x * 0.006 - time * 0.9) * 32 * waveScale +
    Math.sin(x * 0.012 + time * 1.8) * 14 * waveScale;

  // Build the wave path
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i <= segments + 1; i++) {
    const x = (i - 0.5) * step;
    points.push({ x, y: waveY(x) });
  }

  // Draw gradient curtain
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const xc = (prev.x + curr.x) / 2;
    const yc = (prev.y + curr.y) / 2;
    ctx.quadraticCurveTo(prev.x, prev.y, xc, yc);
  }

  // Upward drape
  ctx.lineTo(width, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();

  const curtainGrad = ctx.createLinearGradient(0, baseY + 60, 0, Math.max(0, baseY - curtainHeight));
  curtainGrad.addColorStop(0, colorBottom);
  curtainGrad.addColorStop(0.4, colorMid);
  curtainGrad.addColorStop(0.9, colorTop);
  curtainGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = curtainGrad;
  ctx.fill();

  // Vertical ray striations.
  //
  // These were eighteen identical 30px fillRect columns carrying a vertical
  // gradient and standing on a flat baseline. The gradient softened their tops
  // but their left and right edges stayed perfectly sharp and every column was
  // the same width, so the band read as a bar chart rather than as light.
  //
  // Each ray is now an elongated radial falloff, which has no hard edge in any
  // direction, seated on the wave curve rather than a straight line. Width,
  // length, brightness, lean and drift all vary per ray, and each breathes on
  // its own phase, so no two are alike and none of them reads as a bar.
  const rayCount = 9;
  for (let r = 0; r < rayCount; r++) {
    const seed = r * 12.9898;
    const drift =
      Math.sin(time * 0.55 + seed) * 58 + Math.cos(time * 0.23 + seed * 1.7) * 24;
    const rayX = (((r + 0.5) / rayCount) * width + drift + width) % width;

    const pulse = Math.sin(time * 1.3 + r * 1.7) * 0.5 + 0.5;
    const alpha = 0.04 + pulse * 0.085;
    if (alpha < 0.02) continue;

    // Deterministic per-ray variation, so the spread is irregular but stable
    // from frame to frame instead of flickering.
    const halfWidth = 18 + ((r * 37) % 26);
    const rayLength = curtainHeight * (0.8 + ((r * 53) % 45) / 100);
    const lean = Math.sin(time * 0.28 + seed) * 0.22;

    const sprite = getRaySprite();
    const w = halfWidth * 2;
    const h = rayLength * 1.24;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(rayX, waveY(rayX) - rayLength * 0.42);
    ctx.transform(1, 0, lean, 1, 0, 0);
    ctx.drawImage(sprite, -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  ctx.restore();
}
