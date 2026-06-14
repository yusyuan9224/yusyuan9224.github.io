"use client";

import { useEffect, useState } from "react";
import { syntheticCenters, type Center } from "./seed";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Load the real seed centroids (`public/seed.json`, an array of {x,y,cluster}).
 * Falls back to a synthetic ring so the piece always renders.
 */
export function useSeed(): Center[] | null {
  const [centers, setCenters] = useState<Center[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE}/seed.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("no seed"))))
      .then((data: Center[]) => {
        if (!cancelled) setCenters(Array.isArray(data) && data.length ? data : syntheticCenters());
      })
      .catch(() => {
        if (!cancelled) setCenters(syntheticCenters());
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return centers;
}
