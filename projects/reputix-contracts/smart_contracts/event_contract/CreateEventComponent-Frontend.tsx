// CreateEventComponent.tsx
// Copy this file to your React/Next.js frontend project

import React, { useState } from "react";

// You'll need to install and import these in your frontend:
// npm install @algorandfoundation/algokit-utils
// Then copy the EventContractClient.ts artifacts to your frontend

// Import your contract client (adjust path as needed)
// import { EventContractFactory } from './path/to/EventContractClient';
// import { AlgorandClient } from "@algorandfoundation/algokit-utils";

// Replace with your actual deployed App ID
const CONTRACT_APP_ID = 745914731n;

interface EventFormData {
  name: string;
  date: string;
  location: string;
  capacity: string;
}

interface WalletAccount {
  addr: string;
}

const CreateEventComponent: React.FC = () => {
  const [formData, setFormData] = useState<EventFormData>({
    name: "",
    date: "",
    location: "",
    capacity: "",
  });

  const [walletAccount, setWalletAccount] = useState<WalletAccount | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);
  const [existingEvent, setExistingEvent] = useState<any>(null);

  // Replace this with your actual wallet connection logic
  const connectWallet = async () => {
    try {
      // Example: Pera Wallet connection
      // const wallet = new PeraWalletConnect();
      // const accounts = await wallet.connect();
      // setWalletAccount({ addr: accounts[0] });

      // For demo - replace with your wallet integration
      const mockAccount = {
        addr: "NNCYN6RFCBBR4I35TSBUQUDJHC7M7TNLG6FVGU3FOMRG3PYULQJ47IPJ7A",
      };
      setWalletAccount(mockAccount);
      setMessage({ type: "success", text: "Wallet connected!" });
      await checkExistingEvent(mockAccount);
    } catch (error) {
      setMessage({ type: "error", text: "Failed to connect wallet" });
    }
  };

  const checkExistingEvent = async (account: WalletAccount) => {
    try {
      // Uncomment and modify when you import the actual client
      /*
      const algorand = AlgorandClient.testNet(); // or mainNet()
      const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
        defaultSender: account.addr,
      });

      const appClient = factory.getAppClientById({ appId: CONTRACT_APP_ID });
      const response = await appClient.send.getEventDetails({ args: [] });

      if (response.return?.[0]) {
        setExistingEvent({
          name: response.return[0],
          date: new Date(Number(response.return[1]) * 1000).toLocaleString(),
          location: response.return[2],
          capacity: response.return[3]
        });
      }
      */
    } catch (error) {
      console.log("No existing event found");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const createEvent = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!walletAccount) {
      setMessage({ type: "error", text: "Please connect your wallet first" });
      return;
    }

    setIsLoading(true);

    try {
      // Uncomment and modify when you import the actual client
      /*
      const algorand = AlgorandClient.testNet(); // or mainNet()
      const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
        defaultSender: walletAccount.addr,
      });

      const appClient = factory.getAppClientById({ appId: CONTRACT_APP_ID });

      const eventData = {
        name: formData.name,
        date: Math.floor(new Date(formData.date).getTime() / 1000),
        location: formData.location,
        capacity: parseInt(formData.capacity),
      };

      const response = await appClient.send.createEvent({ args: eventData });

      setMessage({
        type: 'success',
        text: `Event created! TX: ${response.transaction.txID()}`
      });
      */

      // Demo response
      setMessage({ type: "success", text: "Event would be created here!" });
      setFormData({ name: "", date: "", location: "", capacity: "" });
    } catch (error: any) {
      let errorMessage = "Failed to create event";
      if (error.message?.includes("already been created")) {
        errorMessage = "Event already exists for this contract";
      }
      setMessage({ type: "error", text: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Event on Algorand</h2>

      {/* Wallet Connection */}
      {!walletAccount ? (
        <div className="mb-6">
          <button onClick={connectWallet} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg">
            Connect Wallet
          </button>
        </div>
      ) : (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700">
            <span className="font-semibold">Connected:</span> {walletAccount.addr.slice(0, 10)}...{walletAccount.addr.slice(-10)}
          </p>
        </div>
      )}

      {/* Message Display */}
      {message && (
        <div
          className={`mb-4 p-4 rounded-lg ${
            message.type === "success"
              ? "bg-green-50 text-green-700"
              : message.type === "error"
              ? "bg-red-50 text-red-700"
              : "bg-blue-50 text-blue-700"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Event Form */}
      <form onSubmit={createEvent} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="RepuTix Blockchain Summit 2025"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Crypto Arena, Los Angeles"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
          <input
            type="number"
            name="capacity"
            value={formData.capacity}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="1500"
            min="1"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !walletAccount}
          className={`w-full py-3 px-4 rounded-lg font-bold ${
            isLoading || !walletAccount ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-green-500 hover:bg-green-600 text-white"
          }`}
        >
          {isLoading ? "Creating..." : "Create Event on Blockchain"}
        </button>
      </form>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-2">Setup Instructions:</h3>
        <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
          <li>
            Install: <code>npm install @algorandfoundation/algokit-utils</code>
          </li>
          <li>
            Copy <code>EventContractClient.ts</code> from artifacts to your frontend
          </li>
          <li>Uncomment the import statements above</li>
          <li>Replace wallet connection with your preferred wallet (Pera, Defly, etc.)</li>
          <li>Update CONTRACT_APP_ID with your deployed contract ID</li>
        </ol>
      </div>
    </div>
  );
};

export default CreateEventComponent;
