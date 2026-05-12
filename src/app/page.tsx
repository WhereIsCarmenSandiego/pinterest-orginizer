// src/app/page.tsx
// The main dashboard page.
// This is the entry point for the app — it composes all layout and feature components.
// All state (active board, search query) lives here and is passed down as props.

"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import StatsRow from "@/components/ui/StatsRow";
import BoardFilterChips from "@/components/ui/BoardFilterChips";
import SectionHeader from "@/components/ui/SectionHeader";
import Phase2Banner from "@/components/ui/Phase2Banner";
import PinGrid from "@/components/pins/PinGrid";
import { PLACEHOLDER_BOARDS } from "@/data/placeholder";
import { cn } from "@/lib/utils";
import { SlidersHorizontal } from "lucide-react";

export default function DashboardPage() {
  // ── State ──────────────────────────────────────────────────
  const [activeBoardId, setActiveBoardId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ── Derived values ─────────────────────────────────────────
  const activeBoard = activeBoardId
    ? PLACEHOLDER_BOARDS.find((b) => b.id === activeBoardId)
    : null;

  const pageTitle = activeBoard ? activeBoard.name : "All Pins";
  const pageSubtitle = activeBoard
    ? activeBoard.description ?? `${activeBoard.pinCount} pins`
    : "Your complete visual archive across all boards";

  // ── Handlers ───────────────────────────────────────────────
  const handleBoardSelect = (boardId: string | null) => {
    setActiveBoardId(boardId);
    setIsMobileMenuOpen(false); // close mobile menu when a board is selected
  };

  return (
    <div className="flex min-h-screen bg-bg-primary">
      {/* ── Desktop Sidebar ── */}
      <Sidebar
        activeBoardId={activeBoardId ?? undefined}
        onBoardSelect={handleBoardSelect}
      />

      {/* ── Mobile Sidebar Overlay ── */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-bg-primary/70 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          {/* Slide-in sidebar */}
          <div className="relative z-10 w-72 animate-fade-in">
            <Sidebar
              activeBoardId={activeBoardId ?? undefined}
              onBoardSelect={handleBoardSelect}
            />
          </div>
        </div>
      )}

      {/* ── Main content area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMobileMenuToggle={() => setIsMobileMenuOpen((v) => !v)}
          isMobileMenuOpen={isMobileMenuOpen}
        />

        {/* Main scrollable content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-screen-2xl mx-auto px-4 lg:px-6 py-6 space-y-6">

            {/* ── Phase 2 banner ── */}
            <Phase2Banner />

            {/* ── Stats row ── */}
            <section>
              <SectionHeader
                title="Overview"
                subtitle="Your collection at a glance"
                className="mb-4"
              />
              <StatsRow />
            </section>

            {/* ── Divider ── */}
            <div className="border-t border-bg-border" />

            {/* ── Pin grid section ── */}
            <section>
              {/* Header row */}
              <div className="flex items-start sm:items-center justify-between gap-4 mb-4 flex-wrap">
                <SectionHeader
                  title={pageTitle}
                  subtitle={pageSubtitle}
                />
                {/* Sort / filter button — placeholder for Phase 2 */}
                <button
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg",
                    "text-xs font-sans font-medium",
                    "bg-bg-card border border-bg-border",
                    "text-parchment-300/50 hover:text-parchment-200",
                    "hover:bg-bg-hover hover:border-ink-700/30",
                    "transition-all duration-200 focus-gold flex-shrink-0"
                  )}
                >
                  <SlidersHorizontal size={13} />
                  <span className="hidden sm:inline">Sort & Filter</span>
                </button>
              </div>

              {/* Board filter chips */}
              <div className="mb-5">
                <BoardFilterChips
                  activeBoardId={activeBoardId}
                  onBoardSelect={handleBoardSelect}
                />
              </div>

              {/* Pin masonry grid */}
              <PinGrid
                activeBoardId={activeBoardId}
                searchQuery={searchQuery}
              />
            </section>

            {/* ── Bottom padding ── */}
            <div className="h-8" />
          </div>
        </main>
      </div>
    </div>
  );
}
