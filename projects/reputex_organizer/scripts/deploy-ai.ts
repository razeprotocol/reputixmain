import { deploy } from "../reputix-contracts/smart_contracts/ai_reputation_contract/deploy-config";

async function main() {
  try {
    const result = await deploy();
    console.log("Deploy finished:", result);
  } catch (err) {
    console.error("Deploy failed:", err);
    process.exitCode = 1;
  }
}

main();
