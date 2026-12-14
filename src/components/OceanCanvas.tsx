import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

interface OceanCanvasProps {
  intensityBoost?: number;
  rainActive?: boolean;
}

export function OceanCanvas({ intensityBoost = 0, rainActive = false }: OceanCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(intensityBoost);
  const rainRef = useRef(rainActive);

  useEffect(() => {
    boostRef.current = intensityBoost;
  }, [intensityBoost]);

  useEffect(() => {
    rainRef.current = rainActive;
  }, [rainActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const ripples: Ripple[] = [];

    // Multi-layered fluffy bright clouds drifting across the sky
    const clouds = Array.from({ length: 11 }, (_, idx) => ({
      x: (idx * 0.16 * width) % (width + 260) - 130,
      y: height * (0.07 + (idx % 5) * 0.13),
      scale: 0.78 + (idx % 3) * 0.36,
      speed: 0.18 + (idx % 4) * 0.08,
      opacity: 0.52 + (idx % 3) * 0.16,
    }));

    const soapBubbles = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -0.24 - Math.random() * 0.35,
      r: 3 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2,
    }));

    const skySparkles = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.15 - Math.random() * 0.25,
      size: 1.5 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
    }));

    const paperBoats = Array.from({ length: 3 }, (_, idx) => ({
      x: width * (0.16 + idx * 0.32),
      yRatio: 0.8 + idx * 0.05,
      speed: 0.22 + idx * 0.07,
      scale: 0.72 + idx * 0.13,
      phase: idx * 2.1,
    }));

    const raindrops: RainDrop[] = Array.from({ length: 100 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 12 + Math.random() * 14,
      speed: 6.5 + Math.random() * 4.5,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerDown = (e: PointerEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.65,
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointerdown', handlePointerDown);

    // Soft bright cerulean ocean horizon swells at the lower edge
    const waveLayers = [
      { yRatio: 0.74, amp: 12, freq: 0.0036, speed: 0.38, color: 'rgba(130, 200, 247, 0.45)', foam: true },
      { yRatio: 0.81, amp: 15, freq: 0.0046, speed: 0.56, color: 'rgba(98, 179, 237, 0.52)', foam: true },
      { yRatio: 0.89, amp: 18, freq: 0.0052, speed: 0.76, color: 'rgba(72, 158, 224, 0.58)', foam: true },
    ];

    let time = 0;

    const render = () => {
      const boost = boostRef.current;
      const isRaining = rainRef.current;
      time += prefersReducedMotion ? 0 : 0.014 + boost * 0.024;

      // Bright, cheerful daytime sky blue gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, isRaining ? '#6ba9dc' : '#58aef0');
      skyGrad.addColorStop(0.38, isRaining ? '#8bc2ed' : '#85ccf8');
      skyGrad.addColorStop(0.72, isRaining ? '#b7ddf7' : '#bce5ff');
      skyGrad.addColorStop(1, '#e0f4ff');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Warm cheerful daytime sun glow
      const sunX = width * 0.82;
      const sunY = height * 0.14;
      const sunHalo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, Math.min(width, height) * 0.44);
      sunHalo.addColorStop(0, 'rgba(255, 253, 232, 0.85)');
      sunHalo.addColorStop(0.35, 'rgba(255, 249, 214, 0.35)');
      sunHalo.addColorStop(1, 'rgba(133, 204, 248, 0)');
      ctx.fillStyle = sunHalo;
      ctx.fillRect(0, 0, width, height);

      if (!isRaining) {
        ctx.fillStyle = 'rgba(255, 252, 228, 0.95)';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 24, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft drifting fluffy white sky clouds
      clouds.forEach((cloud) => {
        if (!prefersReducedMotion) {
          cloud.x += cloud.speed;
          if (cloud.x - 190 > width) cloud.x = -210;
        }
        ctx.fillStyle = isRaining
          ? `rgba(232, 244, 255, ${cloud.opacity * 0.72})`
          : `rgba(255, 255, 255, ${cloud.opacity})`;
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, 40 * cloud.scale, 0, Math.PI * 2);
        ctx.arc(cloud.x + 34 * cloud.scale, cloud.y - 16 * cloud.scale, 38 * cloud.scale, 0, Math.PI * 2);
        ctx.arc(cloud.x + 74 * cloud.scale, cloud.y - 6 * cloud.scale, 34 * cloud.scale, 0, Math.PI * 2);
        ctx.arc(cloud.x + 102 * cloud.scale, cloud.y + 8 * cloud.scale, 26 * cloud.scale, 0, Math.PI * 2);
        ctx.arc(cloud.x - 24 * cloud.scale, cloud.y + 8 * cloud.scale, 26 * cloud.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Soft bottom clouds / bright sea swells
      waveLayers.forEach((layer, idx) => {
        const baseY = height * layer.yRatio;
        const dynamicAmp = layer.amp * (1 + boost * 0.8);

        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 18) {
          const primary = Math.sin(x * layer.freq + time * layer.speed + idx * 1.7) * dynamicAmp;
          const secondary = Math.cos(x * (layer.freq * 1.8) - time * (layer.speed * 0.7)) * (dynamicAmp * 0.35);
          ctx.lineTo(x, baseY + primary + secondary);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();

        if (layer.foam) {
          ctx.beginPath();
          for (let x = 0; x <= width; x += 18) {
            const primary = Math.sin(x * layer.freq + time * layer.speed + idx * 1.7) * dynamicAmp;
            const secondary = Math.cos(x * (layer.freq * 1.8) - time * (layer.speed * 0.7)) * (dynamicAmp * 0.35);
            const y = baseY + primary + secondary;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      });

      // Tiny gently swaying origami paper boats on the bright sea horizon
      paperBoats.forEach((boat) => {
        if (!prefersReducedMotion) {
          boat.x += boat.speed;
          if (boat.x > width + 50) boat.x = -50;
        }
        const bobY = height * boat.yRatio + Math.sin(time * 1.6 + boat.phase) * 4;
        const tilt = Math.sin(time * 1.3 + boat.phase) * 0.08;
        ctx.save();
        ctx.translate(boat.x, bobY);
        ctx.rotate(tilt);
        ctx.scale(boat.scale, boat.scale);
        ctx.strokeStyle = 'rgba(25, 86, 148, 0.55)';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.lineTo(16, 0);
        ctx.lineTo(10, 7);
        ctx.lineTo(-10, 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(0, -11);
        ctx.lineTo(8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Floating soap bubbles catching sunlight
      soapBubbles.forEach((bubble) => {
        if (!prefersReducedMotion) {
          bubble.y += bubble.vy;
          bubble.x += Math.sin(time * 1.4 + bubble.phase) * 0.28;
          if (bubble.y < -20) {
            bubble.y = height + 20;
            bubble.x = Math.random() * width;
          }
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Bright sky shimmer particles
      skySparkles.forEach((f) => {
        if (!prefersReducedMotion) {
          f.x += f.vx + Math.sin(time + f.phase) * 0.15;
          f.y += f.vy;
          if (f.y < -15) {
            f.y = height + 15;
            f.x = Math.random() * width;
          }
        }
        const glowAlpha = 0.28 + 0.5 * (0.5 + 0.5 * Math.sin(time * 2.2 + f.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Soft sunshower rain when rain audio is active
      if (isRaining) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (const drop of raindrops) {
          if (!prefersReducedMotion) {
            drop.y += drop.speed;
            drop.x -= 1.2;
            if (drop.y > height) {
              drop.y = -20;
              drop.x = Math.random() * (width + 100);
            }
          }
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 2.5, drop.y + drop.len);
        }
        ctx.stroke();
      }

      // Interactive pointer sunlit sky ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.3;
        r.alpha -= 0.012;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full pointer-events-none"
    />
  );
}
