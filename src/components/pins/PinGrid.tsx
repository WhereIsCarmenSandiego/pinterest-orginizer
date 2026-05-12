"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { PLACEHOLDER_PINS } from "@/data/placeholder";
import { usePins } from "@/lib/hooks";
import PinCard from "./PinCard";
import type { Pin } from "@/types";
import { ImageIcon, SearchX } from "lucide-react";

interface PinGridProps {
  activeBoardId: string | null;
  searchQuery: string;
  useRealData?: boolean;
}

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
          : "Click Sync Pinterest to load your real pins!"}
      </p>
    </div>
  );
}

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
  const heights = [320, 220, 280, 360, 240, 300, 200, 340, 260, 310, 230, 290];
  return (
    <div className="masonry-grid">
      {heights.map((h, i) => (
        <PinSkeleton key={i} height={h} />
      ))}
    </div>
  );
}

export default function PinGrid({ activeBoardId, searchQuery, useRealData }: PinGridProps) {
  const { pins: realPins, loading } = usePins(useRealData ? activeBoardId : null);

  const sourcePins = useRealData ? realPins : PLACEHOLDER_PINS;

  const filteredPins = useMemo<Pin[]>(() => {
    let pins = sourcePins;

    if (!useRealData && activeBoardId) {
      pins = pins.filter((p) => p.boardId === activeBoardId);
    }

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
  }, [sourcePins, activeBoardId, searchQuery, useRealData]);

  if (loading && useRealData) {
    return <PinGridSkeleton />;
  }

  if (filteredPins.length === 0) {
    return <EmptyState isSearch={!!searchQuery.trim()} />;
  }

  return (
    <div>
      <p className="text-xs font-mono text-parchment-300/30 mb-4">
        {filteredPins.length} pins
        {searchQuery && (
          <span className="text-ink-400/60">
            {" "}matching &ldquo;{searchQuery}&rdquo;
          </span>
        )}
      </p>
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
