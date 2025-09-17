import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { EventContractFactory } from "../artifacts/event_contract/EventContractClient";

/**
 * Deploy a new EventContract instance for creating an event
 */
export async function deployNewEventContract(userAccount: any, peraWallet?: any) {
  console.log("=== Deploying new EventContract instance ===");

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

  // Create the EventContract factory
  const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
    defaultSender: userAccount.addr,
  });

  // Define the creation fee for the event (0.1 ALGO in microAlgos)
  const creationFeeInMicroAlgos = 100_000;

  try {
    // Deploy a new contract instance
    const { appClient, result } = await factory.deploy({
      onUpdate: "append",
      onSchemaBreak: "append",
      createParams: {
        method: "createApplication",
        args: { fee: creationFeeInMicroAlgos },
      },
    });

    console.log("✅ New EventContract deployed successfully!");
    console.log(`App ID: ${appClient.appClient.appId}`);

    return {
      appId: appClient.appClient.appId,
      appClient: appClient,
    };
  } catch (error) {
    console.error("Failed to deploy EventContract:", error);
    throw error;
  }
}
