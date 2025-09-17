import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { AIReputationContractClient as GeneratedAIClient } from "../artifacts/ai_reputation_contract/AIReputationContractClient";

// Replace with your deployed contract's App ID after deployment
const CONTRACT_APP_ID = 0n;

export class AIReputationContractClient {
  private client: any;
  private userAddress: string;
  private peraWallet: any;

  constructor(userAccount: any, peraWallet?: any) {
    this.userAddress = userAccount.addr;
    this.peraWallet = peraWallet;

    const algorand = AlgorandClient.testNet();

    if (peraWallet) {
      algorand.setDefaultSigner({
        addr: this.userAddress as unknown as any,
        signer: async (txnGroup) => {
          const signedTxns = await peraWallet.signTransaction([txnGroup]);
          return signedTxns;
        },
      });
    }

    // Use the generated client (stub) - in real usage this will be the generated client
    this.client = new GeneratedAIClient({
      algorand,
      appId: CONTRACT_APP_ID,
      defaultSender: this.userAddress,
    } as any);
  }

  async getReputation(): Promise<{ subject: string | null; score: number }> {
    const response = await this.client.send.getReputation?.();
    if (!response) return { subject: null, score: 0 };
    const ret = response.return as any;
    return { subject: ret?.[0] ?? null, score: Number(ret?.[1] ?? 0) };
  }

  async updateReputation(subjectAddr: string, score: number): Promise<string> {
    try {
      const response = await this.client.send.updateReputation({ args: { subjectAddr, score } });
      return response.transaction.txID();
    } catch (err) {
      console.error("Failed to update reputation:", err);
      throw err;
    }
  }
}

export async function createAIReputationClient(walletAccount: any, peraWallet?: any) {
  return new AIReputationContractClient(walletAccount, peraWallet);
}
