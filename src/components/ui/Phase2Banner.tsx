// src/components/ui/Phase2Banner.tsx
// A subtle banner reminding the user what's coming in Phase 2.
// Can be dismissed. Shown once at the top of the dashboard.

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Sparkles, X, ArrowRight } from "lucide-react";

export default function Phase2Banner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "flex items-start sm:items-center gap-4 p-4 rounded-xl",
        "bg-velvet-900/20 border border-velvet-800/25",
        "animate-fade-up"
      )}
    >
      {/* Icon */}
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-velvet-900/50 border border-velvet-800/30 flex items-center justify-center">
        <Sparkles size={14} className="text-velvet-400" />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-sans font-medium text-parchment-200">
          Phase 1 complete — you&apos;re viewing placeholder data
        </p>
        <p className="text-xs font-sans text-parchment-300/40 mt-0.5">
          Phase 2 will add Pinterest OAuth, Supabase sync, and AI image tagging.
        </p>
      </div>

      {/* CTA */}
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "hidden sm:flex items-center gap-1.5 flex-shrink-0",
          "text-xs font-mono text-velvet-400/70 hover:text-velvet-300",
          "transition-colors duration-150"
        )}
      >
        <span>View roadmap</span>
        <ArrowRight size={11} />
      </a>

      {/* Dismiss */}
      <button
        onClick={() => setDismissed(true)}
        className="flex-shrink-0 text-parchment-300/30 hover:text-parchment-200 transition-colors"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  );
}
