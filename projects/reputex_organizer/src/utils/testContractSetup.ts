// Simple test file to check if the imports work
import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { configureMultiEventClient } from "../../../reputix-contracts/smart_contracts/multi_event_contract/frontend-client";

export const testContractSetup = async () => {
  try {
    console.log("Testing AlgorandClient...");
    const algorandClient = AlgorandClient.testNet();

    console.log("Testing configureMultiEventClient...");
    configureMultiEventClient(algorandClient, 745917910);

    console.log("All imports working correctly!");
    return true;
  } catch (error) {
    console.error("Import test failed:", error);
    return false;
  }
};
