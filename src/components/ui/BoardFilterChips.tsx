// src/components/ui/BoardFilterChips.tsx
// Horizontal scrollable row of board chips for quick filtering.
// Shown above the pin grid on all screen sizes.

"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { PLACEHOLDER_BOARDS } from "@/data/placeholder";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";

interface BoardFilterChipsProps {
  activeBoardId: string | null;
  onBoardSelect: (boardId: string | null) => void;
}

export default function BoardFilterChips({
  activeBoardId,
  onBoardSelect,
}: BoardFilterChipsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -200 : 200,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative flex items-center gap-2">
      {/* ── Left scroll button ── */}
      <button
        onClick={() => scrollBy("left")}
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-lg",
          "bg-bg-card border border-bg-border",
          "flex items-center justify-center",
          "text-parchment-300/40 hover:text-parchment-200",
          "hover:bg-bg-hover transition-all duration-150 focus-gold",
          "hidden sm:flex"
        )}
        aria-label="Scroll left"
      >
        <ChevronLeft size={14} />
      </button>

      {/* ── Chips row ── */}
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto hide-scrollbar flex-1"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* "All" chip */}
        <button
          onClick={() => onBoardSelect(null)}
          className={cn(
            "flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full",
            "text-xs font-sans font-medium whitespace-nowrap",
            "border transition-all duration-200 focus-gold",
            activeBoardId === null
              ? "bg-ink-700/60 border-ink-600/60 text-parchment-100 shadow-warm-sm"
              : "bg-bg-card border-bg-border text-parchment-300/60 hover:bg-bg-hover hover:text-parchment-200 hover:border-ink-700/30"
          )}
        >
          <LayoutGrid size={11} />
          All Pins
        </button>

        {/* Board chips */}
        {PLACEHOLDER_BOARDS.map((board) => (
          <button
            key={board.id}
            onClick={() => onBoardSelect(board.id)}
            className={cn(
              "flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full",
              "text-xs font-sans font-medium whitespace-nowrap",
              "border transition-all duration-200 focus-gold",
              activeBoardId === board.id
                ? "bg-ink-700/60 border-ink-600/60 text-parchment-100 shadow-warm-sm"
                : "bg-bg-card border-bg-border text-parchment-300/60 hover:bg-bg-hover hover:text-parchment-200 hover:border-ink-700/30"
            )}
          >
            {board.name}
            <span className="text-parchment-300/30 font-mono text-[10px]">
              {board.pinCount}
            </span>
          </button>
        ))}
      </div>

      {/* ── Right scroll button ── */}
      <button
        onClick={() => scrollBy("right")}
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-lg",
          "bg-bg-card border border-bg-border",
          "flex items-center justify-center",
          "text-parchment-300/40 hover:text-parchment-200",
          "hover:bg-bg-hover transition-all duration-150 focus-gold",
          "hidden sm:flex"
        )}
        aria-label="Scroll right"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
