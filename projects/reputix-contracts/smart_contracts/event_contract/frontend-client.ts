import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { EventContractClient as GeneratedEventContractClient } from "../artifacts/event_contract/EventContractClient";
import { Address } from "algosdk";

/**
 * Frontend client for interacting with EventContract
 * This should be used in your React/Next.js frontend
 */

//Replace with your deployed contract's App ID
const CONTRACT_APP_ID = 745914731n; // Update this after deployment (note the 'n' for bigint)

export interface EventDetails {
  name: string;
  date: Date | string;
  location: string;
  capacity: number;
}

export class EventContractClient {
  private client: GeneratedEventContractClient;
  private userAddress: string;
  private peraWallet: any;

  constructor(userAccount: any, peraWallet?: any) {
    this.userAddress = userAccount.addr;
    this.peraWallet = peraWallet;

    // Use the TestNet client
    const algorand = AlgorandClient.testNet();

    // If we have Pera Wallet, configure it as the default signer
    if (peraWallet) {
      algorand.setDefaultSigner({
        addr: this.userAddress as unknown as Address,
        signer: async (txnGroup) => {
          // Pera Wallet expects an array of transactions
          const signedTxns = await peraWallet.signTransaction([txnGroup]);
          return signedTxns;
        },
      });
    }

    // Create the EventContract client using the generated client
    this.client = new GeneratedEventContractClient({
      algorand,
      appId: CONTRACT_APP_ID,
      defaultSender: this.userAddress,
    });
  }

  /**
   * Create an event (only organizer can call this)
   */
  async createEvent(eventDetails: EventDetails): Promise<string> {
    const eventData = {
      name: eventDetails.name,
      date: Math.floor(new Date(eventDetails.date).getTime() / 1000),
      location: eventDetails.location,
      capacity: eventDetails.capacity,
    };

    try {
      // Use the send method directly - the signer is already configured
      const response = await this.client.send.createEvent({
        args: eventData,
      });
      return response.transaction.txID();
    } catch (error) {
      console.error("Failed to create event:", error);

      // Check if the error is about an event already existing
      if (error instanceof Error && error.message.includes("An event has already been created")) {
        throw new Error(
          "This contract already has an event created. You can either:\n1. Delete the existing event first, or\n2. Deploy a new contract for this event.\n\nOriginal error: " +
            error.message
        );
      }

      throw new Error(`Failed to create event: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  /**
   * Reset the contract by deleting and redeploying (only organizer can call this)
   * This allows creating a new event on the same contract
   */
  async resetContract(): Promise<string> {
    try {
      // Delete the current application
      const response = await this.client.send.delete.deleteApplication();
      console.log("Contract deleted successfully. You can now deploy a new one.");
      return response.transaction.txID();
    } catch (error) {
      console.error("Failed to reset contract:", error);
      throw new Error(`Failed to reset contract: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  /**
   * Get event details (anyone can call this)
   */
  async getEventDetails(): Promise<{
    name: string;
    date: number;
    location: string;
    capacity: number;
  }> {
    const response = await this.client.send.getEventDetails();

    const result = response.return;
    if (!result || !Array.isArray(result) || result.length < 4) {
      throw new Error("Invalid response format from getEventDetails");
    }

    return {
      name: result[0] as string,
      date: Number(result[1]),
      location: result[2] as string,
      capacity: Number(result[3]),
    };
  }

  /**
   * Delete the application (only organizer can call this)
   */
  async deleteApplication(): Promise<string> {
    const response = await this.client.send.delete.deleteApplication();
    return response.transaction.txID();
  }
}

// For React/Next.js usage:
export async function createEventContractClient(walletAccount: any, peraWallet?: any) {
  return new EventContractClient(walletAccount, peraWallet);
}

// Example usage in your frontend:
/*
// In your React component:
import { createEventContractClient } from './path/to/frontend-client';

const YourComponent = () => {
  const [eventClient, setEventClient] = useState(null);

  // After wallet connection
  const connectWallet = async () => {
    const wallet = await connectToWallet(); // Your wallet connection logic
    const client = await createEventContractClient(wallet);
    setEventClient(client);
  };

  // Create event from form data
  const handleCreateEvent = async (formData) => {
    if (!eventClient) return;

    try {
      const txId = await eventClient.createEvent({
        name: formData.eventName,
        date: formData.eventDate,
        location: formData.eventLocation,
        capacity: parseInt(formData.eventCapacity)
      });

      console.log('Event created! Transaction ID:', txId);
    } catch (error) {
      console.error('Failed to create event:', error);
    }
  };

  return (
    // Your JSX here
  );
};
*/
