// src/components/ui/StatsRow.tsx
// A horizontal row of stats cards shown at the top of the dashboard.
// Each card shows a number, label, and optional trend.

import { cn, formatNumber } from "@/lib/utils";
import { PLACEHOLDER_STATS } from "@/data/placeholder";
import {
  ImageIcon,
  Layers,
  Sparkles,
  TrendingUp,
  Clock,
} from "lucide-react";

interface StatCard {
  label: string;
  value: string | number;
  subtext?: string;
  icon: React.ReactNode;
  accent?: "gold" | "velvet" | "rust" | "default";
}

const ACCENT_STYLES = {
  gold: "border-ink-600/30 bg-ink-900/20",
  velvet: "border-velvet-800/30 bg-velvet-900/20",
  rust: "border-rust-600/20 bg-rust-600/5",
  default: "border-bg-border bg-bg-card",
};

const ICON_ACCENTS = {
  gold: "text-ink-400 bg-ink-800/50",
  velvet: "text-velvet-400 bg-velvet-900/50",
  rust: "text-rust-400 bg-rust-600/10",
  default: "text-parchment-300/50 bg-bg-tertiary",
};

function StatCard({ label, value, subtext, icon, accent = "default" }: StatCard) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl border",
        "transition-all duration-300 hover:shadow-card-hover group",
        "animate-fade-up",
        ACCENT_STYLES[accent]
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
          "transition-transform duration-200 group-hover:scale-110",
          ICON_ACCENTS[accent]
        )}
      >
        {icon}
      </div>

      {/* Text */}
      <div>
        <p className="text-xl font-serif font-semibold text-parchment-100 leading-none">
          {typeof value === "number" ? formatNumber(value) : value}
        </p>
        <p className="text-xs font-sans text-parchment-300/50 mt-1">{label}</p>
        {subtext && (
          <p className="text-xs font-mono text-parchment-300/30 mt-0.5">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}

export default function StatsRow() {
  const stats: StatCard[] = [
    {
      label: "Total Pins",
      value: PLACEHOLDER_STATS.totalPins,
      subtext: `+${PLACEHOLDER_STATS.pinsThisMonth} this month`,
      icon: <ImageIcon size={18} />,
      accent: "gold",
    },
    {
      label: "Boards",
      value: PLACEHOLDER_STATS.totalBoards,
      subtext: "across 9 categories",
      icon: <Layers size={18} />,
      accent: "default",
    },
    {
      label: "AI Tagged",
      value: PLACEHOLDER_STATS.aiTagged,
      subtext: "coming in Phase 2",
      icon: <Sparkles size={18} />,
      accent: "velvet",
    },
    {
      label: "Added This Month",
      value: PLACEHOLDER_STATS.pinsThisMonth,
      subtext: "daily sync active",
      icon: <TrendingUp size={18} />,
      accent: "rust",
    },
    {
      label: "Pending Analysis",
      value: PLACEHOLDER_STATS.pendingAnalysis,
      subtext: "awaiting AI tagging",
      icon: <Clock size={18} />,
      accent: "default",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <StatCard {...stat} />
        </div>
      ))}
    </div>
  );
}
