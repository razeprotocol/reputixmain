import { PeraWalletConnect } from "@perawallet/connect";

// Initialize Pera Wallet instance
export const peraWallet = new PeraWalletConnect({
  chainId: 416002, // Algorand TestNet chain ID (use 416001 for MainNet)
});
