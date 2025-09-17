import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { MultiEventContractClient, MultiEventContractFactory } from "./MultiEventContractClient";

async function main() {
  console.log("🚀 Starting MultiEventContract deployment...");

  // Connect to TestNet
  const algorand = AlgorandClient.testNet();

  // For deployment, you'll need to set your mnemonic
  // Replace this with your actual TestNet account mnemonic
  const DEPLOYER_MNEMONIC = process.env.DEPLOYER_MNEMONIC || "YOUR_MNEMONIC_HERE";

  if (DEPLOYER_MNEMONIC === "YOUR_MNEMONIC_HERE") {
    console.error("❌ Please set your DEPLOYER_MNEMONIC environment variable or update the script");
    console.log("💡 You can set it like: set DEPLOYER_MNEMONIC=your mnemonic words here");
    process.exit(1);
  }

  try {
    // Create account from mnemonic
    const deployer = algorand.account.fromMnemonic(DEPLOYER_MNEMONIC);
    console.log("📝 Deployer Address:", deployer.addr);

    // Check account balance
    const accountInfo = await algorand.client.algod.accountInformation(deployer.addr).do();
    const balance = Number(accountInfo.amount) / 1_000_000; // Convert microAlgos to Algos
    console.log("💰 Deployer Balance:", balance, "ALGO");

    if (balance < 0.1) {
      console.error("❌ Insufficient balance. Need at least 0.1 ALGO for deployment");
      console.log("💡 Fund your account at: https://testnet.algoexplorer.io/dispenser");
      process.exit(1);
    }

    console.log("🔄 Deploying MultiEventContract...");

    // Create a factory for deployment
    const factory = new MultiEventContractFactory({
      algorand,
      defaultSender: deployer.addr,
    });

    // Deploy the contract with creation fee of 0 (free events)
    const { result, appClient } = await factory.deploy({
      createParams: {
        method: "createApplication",
        args: { fee: BigInt(0) }, // Free event creation
      },
    });

    console.log("✅ MultiEventContract deployed successfully!");
    console.log("📋 Deployment Details:");
    console.log("  🆔 App ID:", result.appId);
    console.log("  📍 App Address:", result.appAddress);
    console.log("  🌐 AlgoExplorer:", `https://testnet.algoexplorer.io/application/${result.appId}`);

    // Test the deployed contract by creating a sample event
    console.log("\n🧪 Testing contract with sample event...");

    const testEventResult = await appClient.send.createEvent({
      args: {
        name: "Sample Event",
        date: BigInt(Math.floor(Date.now() / 1000) + 86400), // Tomorrow (Unix timestamp)
        location: "Virtual",
        capacity: BigInt(100),
      },
    });

    console.log("✅ Test event created!");
    console.log("  🔗 Transaction ID:", testEventResult.txIds[0]);

    // Get event details to verify
    const eventName = await appClient.send.getEventDetails({ args: [] });
    const totalEvents = await appClient.send.getTotalEvents({ args: [] });

    console.log("\n📊 Contract State:");
    console.log("  📝 Current Event Name:", eventName.return);
    console.log("  🔢 Total Events Created:", totalEvents.return?.toString());

    console.log("\n🎉 Deployment and testing completed successfully!");
    console.log("💡 Use App ID", result.appId, "in your frontend application");

    return {
      appId: result.appId,
      appAddress: result.appAddress,
    };
  } catch (error) {
    console.error("❌ Deployment failed:", error);

    if (error instanceof Error) {
      console.error("Error message:", error.message);
    }

    process.exit(1);
  }
}

// Export for use in other modules
export { MultiEventContractClient };

if (require.main === module) {
  main().catch(console.error);
}
