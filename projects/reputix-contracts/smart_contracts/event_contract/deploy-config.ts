import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { EventContractFactory } from "../artifacts/event_contract/EventContractClient";

// Below is a deployment script for TestNet deployment
export async function deploy(eventConfig?: { name?: string; date?: string | Date; location?: string; capacity?: number }) {
  console.log("=== Deploying EventContract to TestNet ===");

  const algorand = AlgorandClient.fromEnvironment();
  const deployer = await algorand.account.fromEnvironment("DEPLOYER");

  console.log(`Deployer address: ${deployer.addr}`);

  const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
    defaultSender: deployer.addr,
  });

  // Define the creation fee for the event (0.1 ALGO in microAlgos)
  const creationFeeInMicroAlgos = 100_000;

  const { appClient, result } = await factory.deploy({
    onUpdate: "append",
    onSchemaBreak: "append",
    createParams: {
      method: "createApplication",
      args: { fee: creationFeeInMicroAlgos },
    },
  });

  console.log("✅ Contract deployed successfully!");
  console.log(`App ID: ${appClient.appClient.appId}`);
  console.log(`App Address: ${appClient.appAddress}`);
  console.log(`Creation Fee set to: ${creationFeeInMicroAlgos} microAlgos (0.1 ALGO)`);

  // Check if an event already exists
  console.log("\n=== Checking existing event ===");
  try {
    const existingEvent = await appClient.send.getEventDetails({ args: [] });
    console.log("📅 Existing event found:");
    console.log("Event details:", existingEvent.return);
  } catch (error) {
    console.log("ℹ️  No event created yet - ready for frontend to create events");
  }

  console.log("\n🚀 Contract is ready for use!");
  console.log("You can now create events from your frontend using this App ID:", appClient.appClient.appId);

  return {
    appId: appClient.appClient.appId,
    appAddress: appClient.appAddress,
    appClient: appClient,
  };
}
