// src/types/index.ts
// All shared TypeScript types for the app.
// Later you'll expand these with Supabase types.

export interface Pin {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  imageWidth: number;  // used for masonry layout aspect ratio
  imageHeight: number;
  boardId: string;
  boardName: string;
  sourceUrl?: string;
  tags?: string[];
  color?: string;      // dominant color (populated by AI later)
  savedAt: string;     // ISO date string
  aiAnalyzed?: boolean; // Phase 2: will track AI tagging status
}

export interface Board {
  id: string;
  name: string;
  description?: string;
  pinCount: number;
  coverImageUrl?: string;
  createdAt: string;
  category: BoardCategory;
}

export type BoardCategory =
  | "aesthetics"
  | "architecture"
  | "fashion"
  | "food"
  | "nature"
  | "art"
  | "travel"
  | "home"
  | "reading"
  | "other";

export interface StatsCard {
  label: string;
  value: string | number;
  change?: string;
  icon: string;
}

export interface SearchFilters {
  query: string;
  boardId?: string;
  tags?: string[];
  category?: BoardCategory;
}
