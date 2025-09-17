import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet } from "lucide-react";
import {
  WalletConnection as RealWalletConnection,
  ConnectedWallet,
} from "../components/RealWalletConnection";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  // App will provide a callback to notify when a wallet has actually connected
  onWalletConnected?: (address: string, meta?: ConnectedWallet) => void;
}

export function WalletModal({
  isOpen,
  onClose,
  onWalletConnected,
}: WalletModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass rounded-3xl border border-white/20 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-8 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Wallet size={24} className="text-neon-blue" />
                </motion.div>
                <h2 className="text-xl font-bold text-white">Connect Wallet</h2>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <X size={24} />
              </motion.button>
            </div>

            <div className="p-8">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 text-sm mb-8 leading-relaxed"
              >
                Choose your preferred wallet to connect to RepuTix
              </motion.p>

              <div className="space-y-4">
                {/* Render the real wallet connection UI so users can click Pera and the connection
                    flow is handled by RealWalletConnection. It will call onWalletConnected when
                    a session is established. */}
                <RealWalletConnection
                  onWalletConnect={(wallet) => {
                    // Use the first account as the connected address
                    const addr =
                      wallet.activeAccount?.address ||
                      wallet.accounts[0]?.address;
                    if (addr && typeof onWalletConnected === "function") {
                      onWalletConnected(addr, wallet);
                    }
                    // Close modal once connected
                    onClose();
                  }}
                  onWalletDisconnect={() => {
                    // Notify parent that the wallet disconnected
                    if (typeof onWalletConnected === "function") {
                      onWalletConnected("");
                    }
                  }}
                />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 text-center"
              >
                <p className="text-gray-400 text-xs leading-relaxed">
                  By connecting a wallet, you agree to RepuTix's terms of
                  service and privacy policy.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
