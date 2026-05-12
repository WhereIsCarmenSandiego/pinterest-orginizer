"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { cn } from "@/lib/utils";

export default function LoginButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="w-8 h-8 rounded-full bg-bg-tertiary animate-pulse" />
    );
  }

  if (session) {
    return (
      <button
        onClick={() => signOut()}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg",
          "text-xs font-sans font-medium",
          "bg-bg-tertiary border border-bg-border",
          "text-parchment-300/60 hover:text-parchment-200",
          "hover:bg-bg-hover transition-all duration-200"
        )}
      >
        Sign out
      </button>
    );
  }

  return (
    <button
      onClick={() => signIn("pinterest")}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-lg",
        "text-sm font-sans font-medium",
        "bg-rust-500 hover:bg-rust-400",
        "text-white transition-all duration-200"
      )}
    >
      Connect Pinterest
    </button>
  );
}
