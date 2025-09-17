"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../components/auth/AuthProvider";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    await login();
    router.replace("/home");
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center"
      style={{ background: "var(--background)" }}
    >
      <div
        className="p-8 rounded-2xl shadow-lg"
        style={{ background: "var(--secondary)" }}
      >
        <h1
          className="text-lg font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          Connect Wallet
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--foreground)" }}>
          Use AlgoSigner or enter address manually.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={handleLogin}
            className="px-4 py-2 rounded bg-[#212528] text-white"
          >
            Connect
          </button>
        </div>
      </div>
    </main>
  );
}
