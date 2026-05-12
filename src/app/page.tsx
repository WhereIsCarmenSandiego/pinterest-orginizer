"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import StatsRow from "@/components/ui/StatsRow";
import BoardFilterChips from "@/components/ui/BoardFilterChips";
import SectionHeader from "@/components/ui/SectionHeader";
import Phase2Banner from "@/components/ui/Phase2Banner";
import PinGrid from "@/components/pins/PinGrid";
import LoginButton from "@/components/ui/LoginButton";
import SyncButton from "@/components/ui/SyncButton";
import { PLACEHOLDER_BOARDS } from "@/data/placeholder";
import { useBoards } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { SlidersHorizontal } from "lucide-react";

export default function DashboardPage() {
  const { data: session } = useSession();
  const [activeBoardId, setActiveBoardId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { boards: realBoards } = useBoards();
  const boards = session && realBoards.length > 0 ? realBoards : PLACEHOLDER_BOARDS;

  const activeBoard = activeBoardId
    ? boards.find((b) => b.id === activeBoardId)
    : null;

  const pageTitle = activeBoard ? activeBoard.name : "All Pins";
  const pageSubtitle = activeBoard
    ? activeBoard.description ?? `${activeBoard.pinCount} pins`
    : "Your complete visual archive across all boards";

  const handleBoardSelect = (boardId: string | null) => {
    setActiveBoardId(boardId);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-bg-primary">
      <Sidebar
        activeBoardId={activeBoardId ?? undefined}
        onBoardSelect={handleBoardSelect}
      />

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-bg-primary/70 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 animate-fade-in">
            <Sidebar
              activeBoardId={activeBoardId ?? undefined}
              onBoardSelect={handleBoardSelect}
            />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMobileMenuToggle={() => setIsMobileMenuOpen((v) => !v)}
          isMobileMenuOpen={isMobileMenuOpen}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-screen-2xl mx-auto px-4 lg:px-6 py-6 space-y-6">

            {/* Login banner if not connected */}
            {!session ? (
              <div className={cn(
                "flex items-center justify-between gap-4 p-5 rounded-xl",
                "bg-rust-600/10 border border-rust-600/20"
              )}>
                <div>
                  <p className="text-sm font-sans font-medium text-parchment-200">
                    Connect your Pinterest account
                  </p>
                  <p className="text-xs font-sans text-parchment-300/40 mt-0.5">
                    You are viewing placeholder data. Connect Pinterest to see your real pins.
                  </p>
                </div>
                <LoginButton />
              </div>
            ) : (
              <div className={cn(
                "flex items-center justify-between gap-4 p-4 rounded-xl",
                "bg-green-900/20 border border-green-800/25"
              )}>
                <p className="text-sm font-sans text-parchment-200">
                  ✓ Connected as <span className="font-medium">{session.user?.name}</span>
                </p>
                <div className="flex items-center gap-2">
                  <SyncButton />
                  <LoginButton />
                </div>
              </div>
            )}

            {!session && <Phase2Banner />}

            <section>
              <SectionHeader
                title="Overview"
                subtitle="Your collection at a glance"
                className="mb-4"
              />
              <StatsRow />
            </section>

            <div className="border-t border-bg-border" />

            <section>
              <div className="flex items-start sm:items-center justify-between gap-4 mb-4 flex-wrap">
                <SectionHeader
                  title={pageTitle}
                  subtitle={pageSubtitle}
                />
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

              <div className="mb-5">
                <BoardFilterChips
                  activeBoardId={activeBoardId}
                  onBoardSelect={handleBoardSelect}
                />
              </div>

              <PinGrid
                activeBoardId={activeBoardId}
                searchQuery={searchQuery}
                useRealData={!!session}
              />
            </section>

            <div className="h-8" />
          </div>
        </main>
      </div>
    </div>
  );
}
