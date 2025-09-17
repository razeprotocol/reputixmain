import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { AIReputationContractFactory } from "../artifacts/ai_reputation_contract/AIReputationContractClient";

// Below is a deployment script for TestNet deployment
export async function deploy() {
  console.log("=== Deploying AIReputationContract to TestNet ===");

  const algorand = AlgorandClient.fromEnvironment();
  const deployer = await algorand.account.fromEnvironment("DEPLOYER");

  console.log(`Deployer address: ${deployer.addr}`);

  const factory = algorand.client.getTypedAppFactory(AIReputationContractFactory, {
    defaultSender: deployer.addr,
  });

  try {
    const { appClient, result } = await factory.deploy({
      onUpdate: "append",
      onSchemaBreak: "append",
      createParams: {
        method: "createApplication",
        args: {},
      },
    });

    console.log("✅ AIReputationContract deployed successfully!");
    console.log(`App ID: ${appClient.appClient.appId}`);
    console.log(`App Address: ${appClient.appAddress}`);

    return { appId: appClient.appClient.appId, appAddress: appClient.appAddress, appClient };
  } catch (err) {
    console.error("Failed to deploy AIReputationContract:", err);
    throw err;
  }
}
