"use client";

import React from "react";
import { useAuth } from "./AuthProvider";
import { useRouter } from "next/navigation";

export default function AccountBadge() {
  const { user, logout, refreshAccount } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(user.address);
    } catch (_) {
      // ignore
    }
  };

  const balanceAlgo =
    user.account && typeof user.account.amount === "number"
      ? (user.account.amount / 1_000_000).toFixed(6)
      : null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="flex items-center gap-3 bg-white/90 dark:bg-black/80 rounded-full px-3 py-2 shadow-md">
        <div
          style={{ color: "var(--foreground)" }}
          className="text-sm font-medium"
        >
          {user.address.slice(0, 6)}...{user.address.slice(-4)}
        </div>

        {balanceAlgo && (
          <div className="text-sm text-gray-600">{balanceAlgo} ALGO</div>
        )}

        <button
          className="text-sm px-2 py-1 bg-gray-100 rounded"
          onClick={copy}
        >
          Copy
        </button>

        <button
          className="text-sm px-2 py-1 bg-gray-100 rounded"
          onClick={async () => {
            await refreshAccount();
          }}
        >
          Refresh
        </button>

        <button
          className="text-sm px-2 py-1 bg-red-500 text-white rounded"
          onClick={() => {
            logout();
            router.replace("/login");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
