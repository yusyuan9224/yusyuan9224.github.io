"use client";

import dynamic from "next/dynamic";
import { useSeed } from "@/lib/useSeed";
import { Intro } from "@/components/Intro";

// WebGL is browser-only — keep three/R3F out of the static export.
const Scene = dynamic(() => import("@/components/Scene").then((m) => m.Scene), {
  ssr: false,
});

export default function Page() {
  const centers = useSeed();
  return (
    <>
      {/* Living particle background (receives the cursor for the parting effect). */}
      <div className="fixed inset-0 z-0">{centers && <Scene centers={centers} />}</div>

      {/* Vignette so the text stays legible over the flock. */}
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 50% 44%, rgba(11,9,19,0.6), transparent 72%)",
        }}
      />

      <main className="relative z-10">
        <Intro />
      </main>
    </>
  );
}
