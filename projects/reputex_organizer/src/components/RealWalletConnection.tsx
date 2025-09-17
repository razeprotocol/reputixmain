import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { peraWallet } from "../utils/walletUtils";

export interface WalletAccount {
  address: string;
  name?: string;
}

export interface ConnectedWallet {
  id: string;
  metadata: {
    name: string;
    icon: string;
  };
  accounts: WalletAccount[];
  activeAccount?: WalletAccount;
}

interface WalletConnectionProps {
  onWalletConnect: (wallet: ConnectedWallet) => void;
  onWalletDisconnect: () => void;
  connectedWallet?: ConnectedWallet;
}

export function WalletConnection({
  onWalletConnect,
  onWalletDisconnect,
  connectedWallet,
}: WalletConnectionProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  // Check for existing Pera Wallet connection on component mount
  useEffect(() => {
    const handlePeraWalletConnection = (accounts: string[]) => {
      const walletAccounts: WalletAccount[] = accounts.map(
        (address, index) => ({
          address,
          name: `Account ${index + 1}`,
        })
      );

      const wallet: ConnectedWallet = {
        id: "pera",
        metadata: {
          name: "Pera Wallet",
          icon: "https://perawallet.app/icons/icon-512x512.png",
        },
        accounts: walletAccounts,
        activeAccount: walletAccounts[0],
      };

      onWalletConnect(wallet);
    };

    // Only try to reconnect if not already connected
    if (!connectedWallet) {
      // Reconnect to Pera Wallet if already connected
      peraWallet
        .reconnectSession()
        .then((accounts) => {
          if (accounts.length > 0) {
            handlePeraWalletConnection(accounts);
          }
        })
        .catch((e) => {
          console.log("No existing Pera Wallet session:", e);
        });
    }
  }, [onWalletConnect, connectedWallet]);

  const handlePeraWalletConnection = (accounts: string[]) => {
    const walletAccounts: WalletAccount[] = accounts.map((address, index) => ({
      address,
      name: `Account ${index + 1}`,
    }));

    const wallet: ConnectedWallet = {
      id: "pera",
      metadata: {
        name: "Pera Wallet",
        icon: "https://perawallet.app/icons/icon-512x512.png",
      },
      accounts: walletAccounts,
      activeAccount: walletAccounts[0],
    };

    onWalletConnect(wallet);
  };

  const connectPeraWallet = async () => {
    setIsConnecting(true);
    try {
      const accounts = await peraWallet.connect();
      handlePeraWalletConnection(accounts);

      // Force close any lingering modals that might block interactions
      setTimeout(() => {
        const modals = document.querySelectorAll(
          '.wcm-modal, .wcm-overlay, [role="dialog"]'
        );
        modals.forEach((modal) => {
          if (modal instanceof HTMLElement) {
            modal.style.display = "none";
            modal.style.pointerEvents = "none";
          }
        });
      }, 1000);
    } catch (error) {
      console.error("Failed to connect to Pera Wallet:", error);
      // Handle connection rejection or errors
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = async () => {
    try {
      await peraWallet.disconnect();
      onWalletDisconnect();
    } catch (error) {
      console.error("Failed to disconnect:", error);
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
                  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="%234ade80"/><text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial" font-size="12">P</text></svg>';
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
              {connectedWallet.accounts.length > 1 && (
                <p className="text-green-300 text-xs">
                  +{connectedWallet.accounts.length - 1} more accounts
                </p>
              )}
            </div>
          </div>
          <button
            onClick={disconnectWallet}
            className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
          >
            Disconnect
          </button>
        </div>

        {/* Account Selector for multiple accounts */}
        {connectedWallet.accounts.length > 1 && (
          <div className="mt-3 pt-3 border-t border-green-500/20">
            <label className="block text-green-400 text-sm mb-2">
              Select Account:
            </label>
            <select
              value={connectedWallet.activeAccount.address}
              onChange={(e) => {
                const selectedAccount = connectedWallet.accounts.find(
                  (acc) => acc.address === e.target.value
                );
                if (selectedAccount) {
                  const updatedWallet = {
                    ...connectedWallet,
                    activeAccount: selectedAccount,
                  };
                  onWalletConnect(updatedWallet);
                }
              }}
              className="w-full bg-green-900/20 border border-green-500/30 rounded px-3 py-2 text-green-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-400/50"
            >
              {connectedWallet.accounts.map((account, index) => (
                <option key={account.address} value={account.address}>
                  Account {index + 1}: {account.address.slice(0, 8)}...
                  {account.address.slice(-8)}
                </option>
              ))}
            </select>
          </div>
        )}
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-white font-medium">Connect Algorand Wallet</h3>
      <div className="space-y-2">
        <motion.button
          onClick={connectPeraWallet}
          disabled={isConnecting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="https://perawallet.app/icons/icon-512x512.png"
            alt="Pera Wallet"
            className="w-8 h-8 rounded-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="%234ade80"/><text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial" font-size="12">P</text></svg>';
            }}
          />
          <span className="text-white font-medium flex-1 text-left">
            Pera Wallet
          </span>
          {isConnecting && (
            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          )}
        </motion.button>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
          <p className="text-blue-400 text-sm">
            📱 Make sure you have Pera Wallet installed on your mobile device or
            browser extension
          </p>
        </div>
      </div>
    </div>
  );
}
