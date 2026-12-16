import React from "react";
import { DONATION_CONFIG } from "@/config/donation";

interface JustapediaLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export function JustapediaLogo({
  className = "",
  showSubtext = false,
}: JustapediaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-lg shadow-sky-500/20 ring-1 ring-sky-300/40">
        <img
          src={DONATION_CONFIG.logoPath}
          alt="Justapedia official emblem"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-bold tracking-tight text-white">
          Justa<span className="text-sky-400">pedia</span>
          <sup className="ml-0.5 text-[10px] font-semibold text-slate-400">
            &reg;
          </sup>
        </span>
        {showSubtext && (
          <span className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
            Foundation
          </span>
        )}
      </div>
    </div>
  );
}
