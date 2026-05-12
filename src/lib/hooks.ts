import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import type { Pin, Board } from "@/types";

export function usePins(boardId?: string | null) {
  const [pins, setPins] = useState<Pin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPins() {
      setLoading(true);
      let query = supabase
        .from("pins")
        .select("*")
        .order("saved_at", { ascending: false });

      if (boardId) {
        query = query.eq("board_id", boardId);
      }

      const { data, error } = await query;

      if (error) {
        console.error("Error fetching pins:", error);
        setLoading(false);
        return;
      }

      const mapped: Pin[] = (data || []).map((p: any) => ({
        id: p.id,
        title: p.title || "Untitled",
        description: p.description,
        imageUrl: p.image_url,
        imageWidth: p.image_width || 600,
        imageHeight: p.image_height || 800,
        boardId: p.board_id,
        boardName: p.board_name,
        sourceUrl: p.source_url,
        tags: p.tags || [],
        savedAt: p.saved_at,
        aiAnalyzed: p.ai_analyzed || false,
      }));

      setPins(mapped);
      setLoading(false);
    }

    fetchPins();
  }, [boardId]);

  return { pins, loading };
}

export function useBoards() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBoards() {
      const { data, error } = await supabase
        .from("boards")
        .select("*")
        .order("name");

      if (error) {
        console.error("Error fetching boards:", error);
        setLoading(false);
        return;
      }

      const mapped: Board[] = (data || []).map((b: any) => ({
        id: b.id,
        name: b.name,
        description: b.description,
        pinCount: b.pin_count || 0,
        coverImageUrl: b.cover_image_url,
        createdAt: b.created_at,
        category: b.category || "other",
      }));

      setBoards(mapped);
      setLoading(false);
    }

    fetchBoards();
  }, []);

  return { boards, loading };
}
