// src/components/ui/SectionHeader.tsx
// A reusable section header with title, optional subtitle, and optional actions slot.

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  actions,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div>
        <h2 className="font-serif text-lg font-semibold text-parchment-100 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs font-sans text-parchment-300/40 mt-1">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  );
}
