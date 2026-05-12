// src/components/pins/PinCard.tsx
// A single pin card for the masonry grid.
// Shows the image, title on hover, board name, and a save/options button.

"use client";

import { useState } from "react";
import Image from "next/image";
import { cn, timeAgo } from "@/lib/utils";
import type { Pin } from "@/types";
import { Heart, ExternalLink, Bookmark, MoreHorizontal, Tag } from "lucide-react";

interface PinCardProps {
  pin: Pin;
  style?: React.CSSProperties;
}

export default function PinCard({ pin, style }: PinCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Calculate aspect ratio for the image container
  const aspectRatio = pin.imageHeight / pin.imageWidth;
  const paddingBottom = `${aspectRatio * 100}%`;

  return (
    <div
      className="masonry-item animate-scale-in"
      style={style}
    >
      <div
        className={cn(
          "relative rounded-xl overflow-hidden cursor-pointer",
          "border border-bg-border transition-all duration-300",
          "shadow-pin group",
          isHovered && "shadow-pin-hover border-ink-700/40"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* ── Image container ── */}
        {/* We use a padding-bottom trick for aspect ratio before Next.js Image fills in */}
        <div className="relative w-full bg-bg-tertiary" style={{ paddingBottom }}>
          <Image
            src={pin.imageUrl}
            alt={pin.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className={cn(
              "object-cover transition-transform duration-500",
              isHovered && "scale-105"
            )}
          />

          {/* ── Hover overlay ── */}
          <div
            className={cn(
              "absolute inset-0 transition-all duration-300",
              "bg-gradient-to-t from-bg-primary/90 via-bg-primary/30 to-transparent",
              isHovered ? "opacity-100" : "opacity-0"
            )}
          />

          {/* ── Save button (top right) ── */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsSaved((v) => !v);
            }}
            className={cn(
              "absolute top-2 right-2",
              "w-8 h-8 rounded-full flex items-center justify-center",
              "transition-all duration-200 focus-gold",
              "shadow-card",
              isHovered || isSaved ? "opacity-100 scale-100" : "opacity-0 scale-90",
              isSaved
                ? "bg-rust-500 text-white"
                : "bg-bg-card/90 backdrop-blur-sm text-parchment-300/70 hover:text-parchment-100 hover:bg-bg-card"
            )}
            aria-label={isSaved ? "Unsave pin" : "Save pin"}
          >
            <Heart size={13} fill={isSaved ? "currentColor" : "none"} />
          </button>

          {/* ── More options (top left) ── */}
          <button
            className={cn(
              "absolute top-2 left-2",
              "w-8 h-8 rounded-full flex items-center justify-center",
              "bg-bg-card/90 backdrop-blur-sm",
              "text-parchment-300/70 hover:text-parchment-100",
              "transition-all duration-200 focus-gold shadow-card",
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-90"
            )}
            aria-label="More options"
          >
            <MoreHorizontal size={13} />
          </button>

          {/* ── Bottom info overlay ── */}
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 p-3",
              "transition-all duration-300",
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            )}
          >
            {/* Title */}
            <p className="text-sm font-serif font-semibold text-parchment-100 leading-snug line-clamp-2 mb-2">
              {pin.title}
            </p>

            {/* Board + time row */}
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "text-xs font-mono px-2 py-0.5 rounded-md",
                  "bg-ink-800/70 text-ink-300 border border-ink-700/40",
                  "truncate max-w-[120px]"
                )}
              >
                {pin.boardName}
              </span>
              <span className="text-xs font-mono text-parchment-300/40 flex-shrink-0">
                {timeAgo(pin.savedAt)}
              </span>
            </div>

            {/* Action buttons row */}
            <div className="flex items-center gap-2 mt-2">
              {/* Tags */}
              {pin.tags && pin.tags.length > 0 && (
                <button
                  className={cn(
                    "flex items-center gap-1 text-xs font-mono",
                    "text-parchment-300/40 hover:text-parchment-200",
                    "transition-colors duration-150"
                  )}
                  title={pin.tags.join(", ")}
                >
                  <Tag size={11} />
                  <span>{pin.tags.length}</span>
                </button>
              )}

              {/* External link */}
              {pin.sourceUrl && (
                <a
                  href={pin.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "flex items-center gap-1 text-xs font-mono",
                    "text-parchment-300/40 hover:text-parchment-200",
                    "transition-colors duration-150 ml-auto"
                  )}
                >
                  <ExternalLink size={11} />
                </a>
              )}

              {/* Bookmark board */}
              <button
                className={cn(
                  "flex items-center gap-1 text-xs font-mono",
                  "text-parchment-300/40 hover:text-parchment-200",
                  "transition-colors duration-150",
                  !pin.sourceUrl && "ml-auto"
                )}
              >
                <Bookmark size={11} />
              </button>
            </div>
          </div>
        </div>

        {/* ── AI not analyzed badge ── */}
        {!pin.aiAnalyzed && (
          <div
            className={cn(
              "absolute bottom-2 right-2",
              "w-1.5 h-1.5 rounded-full bg-velvet-500/60",
              isHovered ? "opacity-0" : "opacity-100",
              "transition-opacity duration-200"
            )}
            title="Not yet AI-analyzed"
          />
        )}
      </div>
    </div>
  );
}
