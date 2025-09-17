import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { MultiEventContractClient } from "./MultiEventContractClient";
import { Address, isValidAddress } from "algosdk";

let algorandClient: AlgorandClient | undefined;
let contractClient: MultiEventContractClient | undefined;
let connectedWalletAddress: string | undefined;

export const configureMultiEventClient = (algodClient: AlgorandClient, appId: number, walletAddress: string) => {
  algorandClient = algodClient;
  connectedWalletAddress = walletAddress;

  // Validate the wallet address format
  console.log("Validating wallet address:", walletAddress);

  if (!isValidAddress(walletAddress)) {
    throw new Error(`Invalid wallet address format: ${walletAddress}`);
  }

  console.log("Address validation passed with isValidAddress");

  try {
    contractClient = new MultiEventContractClient({
      algorand: algodClient,
      appId: BigInt(appId),
      defaultSender: walletAddress, // Try with string first
    });
    console.log("MultiEventContractClient created successfully");
  } catch (error) {
    console.error("Error creating MultiEventContractClient:", error);
    throw new Error(`Failed to create contract client: ${error instanceof Error ? error.message : String(error)}`);
  }

  console.log(`MultiEventContract client configured for App ID: ${appId} with wallet: ${walletAddress}`);
};
export const createMultiEvent = async (name: string, date: number, location: string, capacity: number) => {
  if (!contractClient || !algorandClient || !connectedWalletAddress) {
    throw new Error("Client not configured. Call configureMultiEventClient first.");
  }

  try {
    // Validate input parameters
    if (!name || typeof name !== "string" || name.trim() === "") {
      throw new Error("Event name is required and must be a non-empty string");
    }
    if (!location || typeof location !== "string" || location.trim() === "") {
      throw new Error("Event location is required and must be a non-empty string");
    }
    if (typeof date !== "number" || isNaN(date) || !isFinite(date)) {
      throw new Error(`Invalid date parameter: ${date}. Must be a valid number (Unix timestamp)`);
    }
    if (typeof capacity !== "number" || isNaN(capacity) || !isFinite(capacity) || capacity <= 0) {
      throw new Error(`Invalid capacity parameter: ${capacity}. Must be a positive number`);
    }

    console.log("Input validation passed:", { name: name.trim(), date, location: location.trim(), capacity });

    // Check account balance first
    console.log("Checking account balance for:", connectedWalletAddress);
    try {
      const accountInfo = await algorandClient.account.getInformation(connectedWalletAddress);
      const balanceInMicroAlgo = Number(accountInfo.balance.microAlgo);
      const balanceInAlgo = balanceInMicroAlgo / 1_000_000;
      console.log(`Account balance: ${balanceInAlgo} ALGO (${balanceInMicroAlgo} microALGO)`);

      if (balanceInMicroAlgo < 2000) {
        throw new Error(
          `Insufficient balance. You have ${balanceInAlgo} ALGO, but need at least 0.002 ALGO for transaction fees. Please fund your account at https://dispenser.testnet.aws.algodev.network/`
        );
      }
    } catch (error) {
      console.error("Error getting account information:", error);
      console.log("Proceeding without balance check...");
    }

    console.log("Creating event with MultiEventContract:", { name: name.trim(), date, location: location.trim(), capacity });

    const result = await contractClient.send.createEvent({
      args: {
        name: name.trim(),
        date: BigInt(Math.floor(date)), // Ensure it's an integer before converting to BigInt
        location: location.trim(),
        capacity: BigInt(Math.floor(capacity)), // Ensure it's an integer before converting to BigInt
      },
      sender: connectedWalletAddress, // Use string directly
    });

    console.log("Event created successfully:", result);
    return result;
  } catch (error: any) {
    console.error("Error creating event:", error);
    throw error;
  }
};

export const getMultiEventDetails = async () => {
  if (!contractClient) {
    throw new Error("Client not configured. Call configureMultiEventClient first.");
  }

  try {
    const eventName = await contractClient.send.getEventDetails({ args: [] });
    const eventId = await contractClient.send.getCurrentEventDetails({ args: [] });
    const eventCreator = await contractClient.send.getCurrentEventCreator({ args: [] });
    const eventDate = await contractClient.send.getCurrentEventDate({ args: [] });
    const eventLocation = await contractClient.send.getCurrentEventLocation({ args: [] });
    const eventCapacity = await contractClient.send.getCurrentEventCapacity({ args: [] });
    const totalEvents = await contractClient.send.getTotalEvents({ args: [] });

    return {
      eventId: Number(eventId.return),
      eventCreator: eventCreator.return ? Buffer.from(eventCreator.return).toString("hex") : "",
      eventName: eventName.return || "",
      eventDate: Number(eventDate.return),
      eventLocation: eventLocation.return || "",
      eventCapacity: Number(eventCapacity.return),
      totalEvents: Number(totalEvents.return),
    };
  } catch (error: any) {
    console.error("Error getting event details:", error);
    throw error;
  }
};

export const getTotalEvents = async (): Promise<number> => {
  if (!contractClient) {
    throw new Error("Client not configured. Call configureMultiEventClient first.");
  }

  try {
    const result = await contractClient.send.getTotalEvents({ args: [] });
    return Number(result.return);
  } catch (error: any) {
    console.error("Error getting total events:", error);
    throw error;
  }
};
