// src/components/pins/PinGrid.tsx
// The masonry grid that displays all pin cards.
// Handles filtering by search query and board selection.
// Uses CSS columns for the masonry effect (no JS lib needed).

"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { PLACEHOLDER_PINS } from "@/data/placeholder";
import PinCard from "./PinCard";
import type { Pin } from "@/types";
import { ImageIcon, SearchX } from "lucide-react";

interface PinGridProps {
  activeBoardId: string | null;
  searchQuery: string;
}

// ── Empty state component ─────────────────────────────────────
function EmptyState({ isSearch }: { isSearch: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-up">
      <div className="w-16 h-16 rounded-2xl bg-bg-tertiary border border-bg-border flex items-center justify-center mb-4">
        {isSearch ? (
          <SearchX size={24} className="text-parchment-300/30" />
        ) : (
          <ImageIcon size={24} className="text-parchment-300/30" />
        )}
      </div>
      <h3 className="font-serif text-lg text-parchment-300/60 mb-2">
        {isSearch ? "No pins found" : "No pins yet"}
      </h3>
      <p className="text-sm font-sans text-parchment-300/30 max-w-xs leading-relaxed">
        {isSearch
          ? "Try a different search term or browse a different board."
          : "Connect your Pinterest account to start syncing pins in Phase 2."}
      </p>
    </div>
  );
}

// ── Skeleton loading card ─────────────────────────────────────
function PinSkeleton({ height }: { height: number }) {
  return (
    <div className="masonry-item">
      <div
        className="rounded-xl shimmer border border-bg-border"
        style={{ height }}
      />
    </div>
  );
}

export function PinGridSkeleton() {
  // Varied heights to mimic real masonry
  const heights = [320, 220, 280, 360, 240, 300, 200, 340, 260, 310, 230, 290];
  return (
    <div className="masonry-grid">
      {heights.map((h, i) => (
        <PinSkeleton key={i} height={h} />
      ))}
    </div>
  );
}

// ── Main PinGrid ──────────────────────────────────────────────
export default function PinGrid({ activeBoardId, searchQuery }: PinGridProps) {
  // Filter pins based on active board and search query
  const filteredPins = useMemo<Pin[]>(() => {
    let pins = PLACEHOLDER_PINS;

    // Filter by board
    if (activeBoardId) {
      pins = pins.filter((p) => p.boardId === activeBoardId);
    }

    // Filter by search query (title, description, tags, board name)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      pins = pins.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.boardName.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    return pins;
  }, [activeBoardId, searchQuery]);

  if (filteredPins.length === 0) {
    return <EmptyState isSearch={!!searchQuery.trim()} />;
  }

  return (
    <div>
      {/* Result count */}
      <p className="text-xs font-mono text-parchment-300/30 mb-4">
        {filteredPins.length === PLACEHOLDER_PINS.length
          ? `${filteredPins.length} pins`
          : `${filteredPins.length} of ${PLACEHOLDER_PINS.length} pins`}
        {searchQuery && (
          <span className="text-ink-400/60">
            {" "}
            matching &ldquo;{searchQuery}&rdquo;
          </span>
        )}
      </p>

      {/* Masonry grid — CSS columns approach */}
      <div className="masonry-grid">
        {filteredPins.map((pin, i) => (
          <PinCard
            key={pin.id}
            pin={pin}
            style={{ animationDelay: `${Math.min(i * 40, 400)}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
