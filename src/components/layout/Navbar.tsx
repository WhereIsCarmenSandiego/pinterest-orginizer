// src/components/layout/Navbar.tsx
// The top navigation bar.
// Contains: search bar, sync status badge, and a placeholder user avatar.

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PLACEHOLDER_STATS } from "@/data/placeholder";
import { timeAgo } from "@/lib/utils";
import {
  Search,
  RefreshCw,
  Bell,
  Menu,
  X,
  Sparkles,
  Clock,
} from "lucide-react";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onMobileMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

export default function Navbar({
  searchQuery,
  onSearchChange,
  onMobileMenuToggle,
  isMobileMenuOpen,
}: NavbarProps) {
  const [isFocused, setIsFocused] = useState(false);

  const lastSynced = timeAgo(PLACEHOLDER_STATS.lastSynced);

  return (
    <header
      className={cn(
        "sticky top-0 z-30",
        "h-16 flex items-center gap-4 px-4 lg:px-6",
        "bg-bg-secondary/80 backdrop-blur-md",
        "border-b border-bg-border"
      )}
    >
      {/* ── Mobile menu toggle ── */}
      <button
        onClick={onMobileMenuToggle}
        className="lg:hidden flex-shrink-0 p-2 rounded-lg text-parchment-300/60 hover:text-parchment-200 hover:bg-bg-hover transition-all focus-gold"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* ── Search bar ── */}
      <div
        className={cn(
          "flex-1 flex items-center gap-3 max-w-xl",
          "bg-bg-tertiary rounded-xl px-4 py-2.5",
          "border transition-all duration-200",
          isFocused
            ? "border-ink-500/60 shadow-warm-sm bg-bg-card"
            : "border-bg-border hover:border-ink-700/40"
        )}
      >
        <Search
          size={15}
          className={cn(
            "flex-shrink-0 transition-colors duration-200",
            isFocused ? "text-ink-400" : "text-parchment-300/30"
          )}
        />
        <input
          type="text"
          placeholder="Search pins, boards, tags…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            "flex-1 bg-transparent text-sm text-parchment-100",
            "placeholder:text-parchment-300/25 outline-none font-sans",
            "min-w-0"
          )}
        />
        {/* Clear button */}
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="flex-shrink-0 text-parchment-300/40 hover:text-parchment-200 transition-colors"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* ── Right side actions ── */}
      <div className="flex items-center gap-2 ml-auto flex-shrink-0">
        {/* Last synced badge */}
        <div
          className={cn(
            "hidden sm:flex items-center gap-2 px-3 py-1.5",
            "bg-bg-tertiary rounded-lg border border-bg-border",
            "text-xs font-mono text-parchment-300/40"
          )}
        >
          <Clock size={11} className="text-ink-400/60" />
          <span>synced {lastSynced}</span>
        </div>

        {/* Sync button — will trigger Pinterest sync in Phase 2 */}
        <button
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg",
            "text-xs font-sans font-medium",
            "bg-bg-tertiary border border-bg-border",
            "text-parchment-300/60 hover:text-parchment-200",
            "hover:border-ink-600/40 hover:bg-bg-hover",
            "transition-all duration-200 focus-gold",
            "hidden md:flex"
          )}
          title="Sync with Pinterest (Phase 2)"
        >
          <RefreshCw size={13} />
          <span>Sync</span>
        </button>

        {/* AI badge — will be active in Phase 2 */}
        <div
          className={cn(
            "hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg",
            "text-xs font-sans font-medium",
            "bg-velvet-900/40 border border-velvet-800/30",
            "text-velvet-300/60"
          )}
          title="AI tagging — Phase 2"
        >
          <Sparkles size={12} />
          <span>AI off</span>
        </div>

        {/* Notification bell */}
        <button
          className={cn(
            "w-9 h-9 flex items-center justify-center rounded-lg",
            "text-parchment-300/40 hover:text-parchment-200",
            "hover:bg-bg-hover transition-all duration-200 focus-gold",
            "relative"
          )}
          aria-label="Notifications"
        >
          <Bell size={16} />
        </button>

        {/* User avatar placeholder */}
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center",
            "bg-ink-700 border border-ink-600/50",
            "text-xs font-serif font-medium text-parchment-200",
            "cursor-pointer hover:border-ink-400/60 transition-all duration-200",
            "select-none"
          )}
          title="Your profile (Pinterest OAuth — Phase 2)"
        >
          Y
        </div>
      </div>
    </header>
  );
}
