import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
import { useState } from "react";
import { motion } from "framer-motion";
import App from "../App";

export interface WalletAccount {
  address: string;
  name: string;
}

export interface MockWallet {
  id: string;
  metadata: {
    name: string;
    icon: string;
  };
  accounts: WalletAccount[];
  activeAccount?: WalletAccount;
  connect: () => Promise<void>;
  disconnect: () => void;
  setActiveAccount: (address: string) => void;
}

interface WalletConnectionProps {
  onWalletConnect: (wallet: MockWallet) => void;
  onWalletDisconnect: () => void;
  connectedWallet?: MockWallet;
}

// Mock wallets for demonstration (replace with real wallet integration)
const mockWallets: MockWallet[] = [
  {
    id: "pera",
    metadata: {
      name: "Pera Wallet",
      icon: "https://perawallet.app/icons/icon-512x512.png",
    },
    accounts: [],
    connect: async function () {
      // Simulate wallet connection
      this.accounts = [
        {
          address:
            "PERA123ABCDEFGHIJKLMNOPQRSTUVWXYZ123ABCDEFGHIJKLMNOPQRSTUVWXYZ",
          name: "Pera Account 1",
        },
      ];
      this.activeAccount = this.accounts[0];
    },
    disconnect: function () {
      this.accounts = [];
      this.activeAccount = undefined;
    },
    setActiveAccount: function (address: string) {
      this.activeAccount = this.accounts.find((acc) => acc.address === address);
    },
  },
  {
    id: "defly",
    metadata: {
      name: "Defly Wallet",
      icon: "https://defly.app/logo.png",
    },
    accounts: [],
    connect: async function () {
      // Simulate wallet connection
      this.accounts = [
        {
          address:
            "DEFLY123ABCDEFGHIJKLMNOPQRSTUVWXYZ123ABCDEFGHIJKLMNOPQRSTUVWXYZ",
          name: "Defly Account 1",
        },
      ];
      this.activeAccount = this.accounts[0];
    },
    disconnect: function () {
      this.accounts = [];
      this.activeAccount = undefined;
    },
    setActiveAccount: function (address: string) {
      this.activeAccount = this.accounts.find((acc) => acc.address === address);
    },
  },
];

export function WalletConnection({
  onWalletConnect,
  onWalletDisconnect,
  connectedWallet,
}: WalletConnectionProps) {
  const [isConnecting, setIsConnecting] = useState<string | null>(null);

  const handleConnect = async (wallet: MockWallet) => {
    setIsConnecting(wallet.id);
    try {
      await wallet.connect();
      onWalletConnect(wallet);
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    } finally {
      setIsConnecting(null);
    }
  };

  const handleDisconnect = () => {
    if (connectedWallet) {
      connectedWallet.disconnect();
      onWalletDisconnect();
    }
  };

  if (connectedWallet && connectedWallet.activeAccount) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-green-500/10 border border-green-500/20 rounded-lg p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={connectedWallet.metadata.icon}
              alt={connectedWallet.metadata.name}
              className="w-8 h-8 rounded-full"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="%234ade80"/><text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial" font-size="12">W</text></svg>';
              }}
            />
            <div>
              <p className="text-green-400 font-medium">
                {connectedWallet.metadata.name}
              </p>
              <p className="text-green-300 text-sm">
                {connectedWallet.activeAccount.address.slice(0, 8)}...
                {connectedWallet.activeAccount.address.slice(-8)}
              </p>
            </div>
          </div>
          <button
            onClick={handleDisconnect}
            className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
          >
            Disconnect
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-white font-medium">Connect Wallet</h3>
      <div className="space-y-2">
        {mockWallets.map((wallet) => (
          <motion.button
            key={wallet.id}
            onClick={() => handleConnect(wallet)}
            disabled={isConnecting === wallet.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all disabled:opacity-50"
          >
            <img
              src={wallet.metadata.icon}
              alt={wallet.metadata.name}
              className="w-8 h-8 rounded-full"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="%234ade80"/><text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial" font-size="12">W</text></svg>';
              }}
            />
            <span className="text-white font-medium">
              {wallet.metadata.name}
            </span>
            {isConnecting === wallet.id && (
              <div className="ml-auto w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
