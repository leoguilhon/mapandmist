import type { CoverBiome } from '@app/shared';
import { useEffect, useRef } from 'react';
import { drawMap } from './draw-map.js';

/** Enough detail for a screen-wide map without freezing the page while it is drawn. */
const MAX_PIXELS = 1_100_000;

interface CoverMapProps {
  readonly biome: CoverBiome;
  readonly seed: number;
  readonly className?: string;
}

/** The generated map of a campaign, filling its container. Decorative: hidden from screen readers. */
export function CoverMap({ biome, seed, className }: CoverMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let frame = 0;
    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const scale = Math.min(density, Math.sqrt(MAX_PIXELS / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      drawMap(canvas, { biome, seed });
    };
    // The observer also reports the first size, so this draws once on mount.
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [biome, seed]);

  return <canvas ref={canvasRef} className={['cover-map', className].join(' ')} aria-hidden />;
}
