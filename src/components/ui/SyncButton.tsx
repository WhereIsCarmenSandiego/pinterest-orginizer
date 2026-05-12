"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { RefreshCw, CheckCircle, AlertCircle } from "lucide-react";

export default function SyncButton() {
  const { data: session } = useSession();
  const [status, setStatus] = useState("idle");

  const handleSync = async () => {
    if (!session?.accessToken) return;
    setStatus("syncing");

    try {
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: session.accessToken }),
      });

      if (res.ok) {
        setStatus("done");
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <button
      onClick={handleSync}
      disabled={status === "syncing"}
    >
      {status === "idle" && "Sync Pinterest"}
      {status === "syncing" && "Syncing..."}
      {status === "done" && "Sync complete!"}
      {status === "error" && "Sync failed"}
    </button>
  );
}