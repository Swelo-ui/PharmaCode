"use client";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const HplcLab = dynamic(() => import("./hplc-lab/Lab"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border-soft bg-[#F6F8FE] p-6 text-center">
      <Loader2
        className="h-8 w-8 animate-spin text-secondary"
        aria-hidden="true"
      />
      <p className="mt-3 font-display text-[17px] font-black text-primary">
        Loading 3D HPLC Laboratory…
      </p>
      <p className="mt-1 max-w-sm text-[13px] text-text-muted">
        Initializing Three.js bench, solvent pumps, C18 column &amp; UV/PDA
        workstation.
      </p>
    </div>
  ),
});

export function HplcSimulator() {
  return <HplcLab />;
}
