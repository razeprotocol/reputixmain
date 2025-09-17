import React, { useState, useEffect } from "react";
import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { EventContractFactory } from "../artifacts/event_contract/EventContractClient";

// Replace with your deployed contract's App ID
const CONTRACT_APP_ID = 745914731n;

interface EventFormData {
  name: string;
  date: string;
  location: string;
  capacity: string;
}

interface WalletAccount {
  addr: string;
  // Add other wallet properties as needed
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

  // Mock wallet connection - replace with your actual wallet integration
  const connectWallet = async () => {
    try {
      // This is where you'd integrate with Pera Wallet, Defly, etc.
      // For demo purposes, using a mock account
      const mockAccount = {
        addr: "NNCYN6RFCBBR4I35TSBUQUDJHC7M7TNLG6FVGU3FOMRG3PYULQJ47IPJ7A", // Your organizer address
      };
      setWalletAccount(mockAccount);
      setMessage({ type: "success", text: "Wallet connected successfully!" });

      // Check for existing event
      await checkExistingEvent(mockAccount);
    } catch (error) {
      setMessage({ type: "error", text: "Failed to connect wallet" });
    }
  };

  const checkExistingEvent = async (account: WalletAccount) => {
    try {
      const algorand = AlgorandClient.testNet();
      const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
        defaultSender: account.addr,
      });

      const appClient = factory.getAppClientById({ appId: CONTRACT_APP_ID });

      const response = await appClient.send.getEventDetails({ args: [] });

      if (response.return[0]) {
        // If event name exists
        setExistingEvent({
          name: response.return[0],
          date: new Date(response.return[1] * 1000).toLocaleString(),
          location: response.return[2],
          capacity: response.return[3],
        });
        setMessage({ type: "info", text: "An event already exists for this contract" });
      }
    } catch (error) {
      // No existing event, which is fine
      setMessage({ type: "info", text: "No existing event found. You can create a new one." });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

    if (!formData.name || !formData.date || !formData.location || !formData.capacity) {
      setMessage({ type: "error", text: "Please fill in all fields" });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const algorand = AlgorandClient.testNet();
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

      const response = await appClient.send.createEvent({
        args: eventData,
      });

      setMessage({
        type: "success",
        text: `Event created successfully! Transaction ID: ${response.transaction.txID()}`,
      });

      // Reset form
      setFormData({ name: "", date: "", location: "", capacity: "" });

      // Refresh existing event data
      await checkExistingEvent(walletAccount);
    } catch (error: any) {
      console.error("Error creating event:", error);
      let errorMessage = "Failed to create event";

      if (error.message?.includes("already been created")) {
        errorMessage = "An event has already been created for this contract";
      } else if (error.message?.includes("Only the organizer")) {
        errorMessage = "Only the contract organizer can create events";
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
          <button
            onClick={connectWallet}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            Connect Wallet
          </button>
        </div>
      ) : (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700">
            <span className="font-semibold">Connected:</span> {walletAccount.addr.slice(0, 10)}...{walletAccount.addr.slice(-10)}
          </p>
          <p className="text-sm text-green-600 mt-1">Contract App ID: {CONTRACT_APP_ID.toString()}</p>
        </div>
      )}

      {/* Existing Event Display */}
      {existingEvent && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-800 mb-2">Existing Event:</h3>
          <div className="text-yellow-700 text-sm">
            <p>
              <strong>Name:</strong> {existingEvent.name}
            </p>
            <p>
              <strong>Date:</strong> {existingEvent.date}
            </p>
            <p>
              <strong>Location:</strong> {existingEvent.location}
            </p>
            <p>
              <strong>Capacity:</strong> {existingEvent.capacity}
            </p>
          </div>
        </div>
      )}

      {/* Message Display */}
      {message && (
        <div
          className={`mb-4 p-4 rounded-lg ${
            message.type === "success"
              ? "bg-green-50 border border-green-200 text-green-700"
              : message.type === "error"
              ? "bg-red-50 border border-red-200 text-red-700"
              : "bg-blue-50 border border-blue-200 text-blue-700"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Event Creation Form */}
      <form onSubmit={createEvent} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Event Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., RepuTix Blockchain Summit 2025"
            disabled={!!existingEvent}
          />
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Event Date & Time
          </label>
          <input
            type="datetime-local"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={!!existingEvent}
          />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Crypto Arena, Los Angeles"
            disabled={!!existingEvent}
          />
        </div>

        <div>
          <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 mb-1">
            Capacity
          </label>
          <input
            type="number"
            id="capacity"
            name="capacity"
            value={formData.capacity}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 1500"
            min="1"
            disabled={!!existingEvent}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !walletAccount || !!existingEvent}
          className={`w-full py-3 px-4 rounded-lg font-bold transition-colors ${
            isLoading || !walletAccount || existingEvent
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Creating Event...
            </span>
          ) : existingEvent ? (
            "Event Already Exists"
          ) : (
            "Create Event on Blockchain"
          )}
        </button>
      </form>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-2">Instructions:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>1. Connect your wallet (must be the organizer address)</li>
          <li>2. Fill in the event details</li>
          <li>3. Click "Create Event on Blockchain" to submit</li>
          <li>4. Confirm the transaction in your wallet</li>
          <li>5. Each contract can only have one event</li>
        </ul>
      </div>
    </div>
  );
};

export default CreateEventComponent;
