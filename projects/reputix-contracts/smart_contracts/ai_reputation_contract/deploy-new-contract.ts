import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { AIReputationContractFactory } from "../artifacts/ai_reputation_contract/AIReputationContractClient";

/**
 * Deploy a new AIReputationContract instance for demo
 */
export async function deployNewAIReputationContract(userAccount: any, peraWallet?: any) {
  console.log("=== Deploying new AIReputationContract instance ===");

  const algorand = AlgorandClient.testNet();

  // Set up the signer if we have Pera Wallet
  if (peraWallet) {
    algorand.setDefaultSigner({
      addr: userAccount.addr as unknown as any,
      signer: async (txnGroup) => {
        const signedTxns = await peraWallet.signTransaction([txnGroup]);
        return signedTxns;
      },
    });
  }

  // Create the AIReputationContract factory
  const factory = algorand.client.getTypedAppFactory(AIReputationContractFactory, {
    defaultSender: userAccount.addr,
  });

  try {
    // Deploy a new contract instance
    const { appClient, result } = await factory.deploy({
      onUpdate: "append",
      onSchemaBreak: "append",
      createParams: {
        method: "createApplication",
        args: {},
      },
    });

    console.log("✅ New AIReputationContract deployed successfully!");
    console.log(`App ID: ${appClient.appClient.appId}`);

    return {
      appId: appClient.appClient.appId,
      appClient: appClient,
    };
  } catch (error) {
    console.error("Failed to deploy AIReputationContract:", error);
    throw error;
  }
}
