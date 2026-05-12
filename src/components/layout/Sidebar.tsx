// src/components/layout/Sidebar.tsx
// The left sidebar with navigation, board list, and categories.
// On mobile it's hidden; on desktop it's fixed on the left.

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PLACEHOLDER_BOARDS } from "@/data/placeholder";
import type { Board, BoardCategory } from "@/types";
import {
  BookOpen,
  Home,
  Layers,
  MapPin,
  Palette,
  Shirt,
  Trees,
  Utensils,
  Compass,
  Sparkles,
  ChevronDown,
  Plus,
} from "lucide-react";

// ── Category icon mapping ─────────────────────────────────────
const CATEGORY_ICONS: Record<BoardCategory, React.ReactNode> = {
  aesthetics: <Sparkles size={14} />,
  architecture: <Layers size={14} />,
  fashion: <Shirt size={14} />,
  food: <Utensils size={14} />,
  nature: <Trees size={14} />,
  art: <Palette size={14} />,
  travel: <Compass size={14} />,
  home: <Home size={14} />,
  reading: <BookOpen size={14} />,
  other: <MapPin size={14} />,
};

// ── Types ─────────────────────────────────────────────────────
interface SidebarProps {
  activeBoardId?: string;
  onBoardSelect: (boardId: string | null) => void;
}

// ── BoardItem subcomponent ────────────────────────────────────
function BoardItem({
  board,
  isActive,
  onClick,
}: {
  board: Board;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg",
        "text-left transition-all duration-200 group focus-gold",
        isActive
          ? "bg-ink-800/60 text-parchment-100 glow-gold"
          : "text-parchment-300/70 hover:bg-bg-hover hover:text-parchment-200"
      )}
    >
      {/* Category icon pill */}
      <span
        className={cn(
          "flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center",
          "transition-colors duration-200",
          isActive
            ? "bg-ink-600 text-parchment-100"
            : "bg-bg-tertiary text-parchment-300/50 group-hover:bg-bg-hover group-hover:text-parchment-300"
        )}
      >
        {CATEGORY_ICONS[board.category]}
      </span>

      {/* Board name + pin count */}
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-sans font-medium truncate leading-tight">
          {board.name}
        </span>
        <span className="block text-xs text-parchment-300/40 font-mono mt-0.5">
          {board.pinCount} pins
        </span>
      </span>

      {/* Active indicator dot */}
      {isActive && (
        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-ink-400" />
      )}
    </button>
  );
}

// ── Main Sidebar ──────────────────────────────────────────────
export default function Sidebar({ activeBoardId, onBoardSelect }: SidebarProps) {
  const [boardsExpanded, setBoardsExpanded] = useState(true);

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col",
        "w-[var(--sidebar-width)] flex-shrink-0",
        "h-screen sticky top-0",
        "bg-bg-secondary border-r border-bg-border",
        "overflow-y-auto overflow-x-hidden"
      )}
    >
      {/* ── Logo / App name ── */}
      <div className="px-5 pt-7 pb-5 border-b border-bg-border">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl italic text-gradient-gold">
            Pintheca
          </span>
          <span className="text-xs font-mono text-parchment-300/30 tracking-widest uppercase">
            v1
          </span>
        </div>
        <p className="text-xs text-parchment-300/40 mt-1 font-sans">
          Your visual archive
        </p>
      </div>

      {/* ── Navigation ── */}
      <nav className="px-3 pt-4 pb-2">
        <button
          onClick={() => onBoardSelect(null)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg",
            "text-sm font-medium transition-all duration-200 focus-gold",
            activeBoardId === null
              ? "bg-ink-800/60 text-parchment-100 glow-gold"
              : "text-parchment-300/70 hover:bg-bg-hover hover:text-parchment-200"
          )}
        >
          <span
            className={cn(
              "w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0",
              activeBoardId === null
                ? "bg-ink-600 text-parchment-100"
                : "bg-bg-tertiary text-parchment-300/50"
            )}
          >
            <Home size={14} />
          </span>
          All Pins
        </button>
      </nav>

      {/* ── Boards section ── */}
      <div className="px-3 pt-4 flex-1">
        {/* Section header */}
        <button
          onClick={() => setBoardsExpanded((v) => !v)}
          className="w-full flex items-center justify-between px-3 py-1.5 mb-1 group"
        >
          <span className="text-xs font-mono font-medium tracking-widest uppercase text-parchment-300/40 group-hover:text-parchment-300/70 transition-colors">
            Boards
          </span>
          <ChevronDown
            size={12}
            className={cn(
              "text-parchment-300/30 transition-transform duration-200",
              !boardsExpanded && "-rotate-90"
            )}
          />
        </button>

        {/* Board list */}
        {boardsExpanded && (
          <div className="flex flex-col gap-0.5 animate-fade-in">
            {PLACEHOLDER_BOARDS.map((board) => (
              <BoardItem
                key={board.id}
                board={board}
                isActive={activeBoardId === board.id}
                onClick={() => onBoardSelect(board.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Footer: Add Board CTA ── */}
      <div className="px-4 py-4 border-t border-bg-border mt-auto">
        <button
          className={cn(
            "w-full flex items-center gap-2 px-3 py-2.5 rounded-lg",
            "text-sm text-parchment-300/50 hover:text-parchment-200",
            "border border-dashed border-bg-border hover:border-ink-600",
            "transition-all duration-200 hover:bg-bg-hover focus-gold"
          )}
        >
          <Plus size={14} />
          <span className="font-sans">New board</span>
        </button>
        {/* Phase 2 notice */}
        <p className="text-xs text-parchment-300/25 text-center mt-3 font-mono leading-relaxed">
          Pinterest sync coming soon
        </p>
      </div>
    </aside>
  );
}
