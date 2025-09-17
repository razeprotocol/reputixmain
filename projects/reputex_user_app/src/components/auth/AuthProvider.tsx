"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type User = { address: string; account?: any } | null;

type AuthContextValue = {
  user: User;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => void;
  setAddressManually: (addr: string) => void;
  refreshAccount: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);
  const [lastFetchError, setLastFetchError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth_user");
      if (raw) {
        const parsed = JSON.parse(raw);
        setUser(parsed);
        // try to refresh account info immediately
        if (parsed && parsed.address) {
          (async () => {
            try {
              const res = await fetch(
                `https://api.testnet.algoexplorer.io/v2/accounts/${parsed.address}`
              );
              if (res.ok) {
                const account = await res.json();
                setUser({ address: parsed.address, account });
                localStorage.setItem(
                  "auth_user",
                  JSON.stringify({ address: parsed.address, account })
                );
                setLastFetchError(null);
              } else {
                setLastFetchError(`status:${res.status}`);
              }
            } catch (err: any) {
              const msg = err?.message || String(err);
              setLastFetchError(msg);
            }
          })();
        }
      }
    } catch (e) {
      // ignore
    }
    setLoading(false);
  }, []);

  const persist = (u: User) => {
    setUser(u);
    if (u) localStorage.setItem("auth_user", JSON.stringify(u));
    else localStorage.removeItem("auth_user");
  };

  const fetchAccount = async (address: string) => {
    try {
      const res = await fetch(
        `https://api.testnet.algoexplorer.io/v2/accounts/${address}`
      );
      if (!res.ok) throw new Error(`status:${res.status}`);
      const account = await res.json();
      setLastFetchError(null);
      return account;
    } catch (err: any) {
      const msg = err?.message || String(err);
      setLastFetchError(msg);
      // eslint-disable-next-line no-console
      console.warn("fetchAccount failed", msg);
      return null;
    }
  };

  const refreshAccount = async () => {
    if (!user?.address) return;
    const account = await fetchAccount(user.address);
    persist({ address: user.address, account });
  };

  const login = async () => {
    // Try AlgoSigner first, then MyAlgoConnect as a fallback
    let address: string | undefined;

    try {
      const AlgoSigner = (window as any).AlgoSigner;
      if (AlgoSigner) {
        await AlgoSigner.connect();
        const accounts = await AlgoSigner.accounts({ ledger: "TestNet" }).catch(
          (e: any) => {
            // log and return empty
            // eslint-disable-next-line no-console
            console.warn("AlgoSigner accounts error", e);
            return [];
          }
        );
        address = accounts && accounts[0] && accounts[0].address;
      }
    } catch (err: any) {
      // eslint-disable-next-line no-console
      console.warn("AlgoSigner connect failed", err);
    }

    if (!address) {
      try {
        // dynamic import MyAlgoConnect if available in node_modules after npm install
        const MyAlgoConnectModule = await import("@randlabs/myalgo-connect");
        // default export
        const MyAlgoConnect =
          (MyAlgoConnectModule as any).default || MyAlgoConnectModule;
        const myAlgo = new MyAlgoConnect();
        const accounts = await myAlgo.connect();
        if (accounts && accounts[0]) address = accounts[0].address;
      } catch (err: any) {
        // eslint-disable-next-line no-console
        console.warn("MyAlgo connect failed", err);
      }
    }

    if (!address) {
      const manual = window.prompt("Enter your wallet address (dev fallback):");
      if (manual) address = manual.trim();
    }

    if (address) {
      const account = await fetchAccount(address);
      persist({ address, account });
    }
  };

  const logout = () => {
    persist(null);
  };

  const setAddressManually = (addr: string) => {
    persist({ address: addr });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        setAddressManually,
        refreshAccount,
        lastFetchError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export default AuthProvider;
