/** Cluster palette (hex), mirrored from the wider local-AI portfolio. No purple. */
export const PALETTE: string[] = [
  "#38bdf8",
  "#fbbf24",
  "#34d399",
  "#f87171",
  "#a3e635",
  "#2dd4bf",
  "#fb923c",
  "#f472b6",
  "#60a5fa",
  "#facc15",
];

export function hexToRgb01(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ];
}

export function clusterRgb(cluster: number): [number, number, number] {
  const i = ((cluster % PALETTE.length) + PALETTE.length) % PALETTE.length;
  return hexToRgb01(PALETTE[i]!);
}
