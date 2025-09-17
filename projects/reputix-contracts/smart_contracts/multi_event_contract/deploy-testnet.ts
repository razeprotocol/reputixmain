import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { MultiEventContractFactory } from "./MultiEventContractClient";
import * as dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

async function deployToTestNet() {
  console.log("🚀 Deploying MultiEventContract to TestNet...");

  // Get mnemonic from environment variables
  const DEPLOYER_MNEMONIC = process.env.DEPLOYER_MNEMONIC;

  if (!DEPLOYER_MNEMONIC) {
    console.error("❌ DEPLOYER_MNEMONIC not found in .env file");
    console.log("💡 Make sure your .env file contains:");
    console.log('DEPLOYER_MNEMONIC="your 25 word mnemonic phrase here"');
    process.exit(1);
  }

  try {
    // Connect to TestNet
    const algorand = AlgorandClient.testNet();

    // Create account from mnemonic
    const deployer = algorand.account.fromMnemonic(DEPLOYER_MNEMONIC);
    console.log("📝 Deployer Address:", deployer.addr);

    // Check account balance
    console.log("💰 Checking account balance...");
    const accountInfo = await algorand.client.algod.accountInformation(deployer.addr).do();
    const balance = Number(accountInfo.amount) / 1_000_000;
    console.log("💰 Account Balance:", balance, "ALGO");

    if (balance < 0.1) {
      console.error("❌ Insufficient balance. Need at least 0.1 ALGO for deployment");
      console.log("💡 Fund your account at: https://testnet.algoexplorer.io/dispenser");
      console.log("📍 Your address:", deployer.addr);
      process.exit(1);
    }

    // Create factory for deployment
    const factory = new MultiEventContractFactory({
      algorand,
      defaultSender: deployer.addr,
    });

    console.log("🔄 Creating MultiEventContract...");

    // Deploy the contract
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

    // Test the contract by creating an event
    console.log("\n🧪 Testing contract with sample event...");

    const testResult = await appClient.send.createEvent({
      args: {
        name: "Test Event - " + new Date().toISOString(),
        date: BigInt(Math.floor(Date.now() / 1000) + 86400), // Tomorrow
        location: "TestNet Virtual",
        capacity: BigInt(100),
      },
    });

    console.log("✅ Test event created successfully!");
    console.log("  🔗 Transaction ID:", testResult.txIds[0]);

    // Verify contract state
    const eventName = await appClient.send.getEventDetails({ args: [] });
    const totalEvents = await appClient.send.getTotalEvents({ args: [] });
    const eventId = await appClient.send.getCurrentEventDetails({ args: [] });

    console.log("\n📊 Contract State:");
    console.log("  📝 Current Event:", eventName.return);
    console.log("  🆔 Event ID:", eventId.return?.toString());
    console.log("  🔢 Total Events:", totalEvents.return?.toString());

    console.log("\n🎉 Deployment and testing completed!");
    console.log("💡 Integration Code for Frontend:");
    console.log(`configureMultiEventClient(algorandClient, ${result.appId});`);

    return {
      appId: result.appId,
      appAddress: result.appAddress,
      testTxId: testResult.txIds[0],
    };
  } catch (error) {
    console.error("❌ Deployment failed:", error);

    if (error instanceof Error) {
      console.error("Error details:", error.message);
    }

    throw error;
  }
}

// Run deployment
deployToTestNet()
  .then((result) => {
    console.log("\n🚀 DEPLOYMENT SUCCESSFUL! 🚀");
    console.log("Use App ID", result?.appId, "in your frontend");
  })
  .catch((error) => {
    console.error("\n💥 DEPLOYMENT FAILED");
    process.exit(1);
  });
