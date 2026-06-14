import { clusterRgb } from "./palette";

/** A seed point — a real embedding cluster centroid the particles bloom from. */
export interface Center {
  x: number;
  y: number;
  cluster: number;
}

function gauss(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Fallback when no real seed is present: blobs arranged on a ring. */
export function syntheticCenters(n = 400, k = 8): Center[] {
  const out: Center[] = [];
  for (let i = 0; i < n; i++) {
    const c = i % k;
    const a = (c / k) * Math.PI * 2 + gauss() * 0.18;
    const rad = 10 * (0.45 + Math.random() * 0.55);
    out.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad, cluster: c });
  }
  return out;
}

export interface Particles {
  positions: Float32Array;
  colors: Float32Array;
  seeds: Float32Array;
  count: number;
}

/**
 * Expand seed centroids into ~`target` particles: each centroid blooms a
 * gaussian cloud of particles in its cluster colour. The flock keeps the
 * structure of the real latent space while being dense enough to feel alive.
 */
export function buildParticles(centers: Center[], target = 110000): Particles {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const c of centers) {
    minX = Math.min(minX, c.x);
    maxX = Math.max(maxX, c.x);
    minY = Math.min(minY, c.y);
    maxY = Math.max(maxY, c.y);
  }
  const EXTENT = 12;
  const span = Math.max(maxX - minX, maxY - minY, 1e-3);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const perCenter = Math.max(8, Math.floor(target / Math.max(centers.length, 1)));
  const count = centers.length * perCenter;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  let idx = 0;
  for (const c of centers) {
    const nx = ((c.x - cx) / span) * 2 * EXTENT;
    const ny = ((c.y - cy) / span) * 2 * EXTENT;
    const rgb = clusterRgb(c.cluster);
    for (let j = 0; j < perCenter; j++) {
      positions[idx * 3] = nx + gauss() * 1.15;
      positions[idx * 3 + 1] = ny + gauss() * 1.15;
      positions[idx * 3 + 2] = gauss() * 1.8;
      colors[idx * 3] = rgb[0];
      colors[idx * 3 + 1] = rgb[1];
      colors[idx * 3 + 2] = rgb[2];
      seeds[idx] = Math.random();
      idx += 1;
    }
  }
  return { positions, colors, seeds, count };
}
