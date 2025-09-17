import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Image, Shield, Upload, X, ArrowLeft } from "lucide-react";
import {
  WalletConnection,
  ConnectedWallet,
} from "../components/RealWalletConnection";
import { peraWallet } from "../utils/walletUtils";

// Prop interface, consistent with App.tsx
interface CreateEventProps {
  onBack: () => void;
  onCreateEvent: (event: {
    name: string;
    date: string;
    time: string;
    location: string;
    description: string;
    capacity?: number;
    ticketType: "free" | "paid";
    requireApproval: boolean;
    badgeImage?: string;
    eventImage?: string;
    skillTags?: string[];
  }) => void;
}

export function CreateEvent({ onCreateEvent, onBack }: CreateEventProps) {
  const [connectedWallet, setConnectedWallet] = useState<
    ConnectedWallet | undefined
  >();

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    description: "",
    capacity: "",
    ticketType: "free" as "free" | "paid",
    requireApproval: false,
    skillTags: [] as string[],
  });

  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const [badgeImage, setBadgeImage] = useState<string | null>(null);
  const [eventImage, setEventImage] = useState<string | null>(null);
  const [newSkillTag, setNewSkillTag] = useState("");

  // Smart contract related state
  const [isContractConfigured, setIsContractConfigured] =
    useState<boolean>(false);
  const [isCreatingEvent, setIsCreatingEvent] = useState(false);
  const [transactionError, setTransactionError] = useState<string | null>(null);

  // Refs for the hidden file input elements
  const eventImageInputRef = useRef<HTMLInputElement>(null);
  const badgeImageInputRef = useRef<HTMLInputElement>(null);

  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (eventImage) URL.revokeObjectURL(eventImage);
      if (badgeImage) URL.revokeObjectURL(badgeImage);
    };
  }, [eventImage, badgeImage]);

  // Effect to initialize event client when wallet connects
  useEffect(() => {
    const initializeEventClient = async () => {
      if (connectedWallet && connectedWallet.activeAccount) {
        try {
          console.log("Initializing MultiEventContract client...");
          console.log(
            "Connected wallet:",
            connectedWallet.activeAccount.address
          );

          // Try to import AlgorandClient
          const { AlgorandClient } = await import(
            "@algorandfoundation/algokit-utils"
          );
          console.log("AlgorandClient imported successfully");

          // Create AlgorandClient for TestNet
          const algorandClient = AlgorandClient.testNet();
          console.log("AlgorandClient created for TestNet");

          // Configure the signer for Pera Wallet
          try {
            algorandClient.setDefaultSigner({
              addr: connectedWallet.activeAccount.address,
              signer: async (txnGroup: any) => {
                console.log("Signing transaction with Pera Wallet");
                const signedTxns = await peraWallet.signTransaction([txnGroup]);
                return signedTxns;
              },
            } as any);
            console.log("Pera Wallet signer configured successfully");
          } catch (signerError) {
            console.warn(
              "Could not configure signer, continuing without it:",
              signerError
            );
          }

          // Configure the multi-event contract client with App ID 745917910
          console.log(
            "Configuring MultiEventContract with App ID 745917910..."
          );

          const { configureMultiEventClient } = await import(
            "../../../reputix-contracts/smart_contracts/multi_event_contract/frontend-client"
          );
          configureMultiEventClient(
            algorandClient,
            745917910,
            connectedWallet.activeAccount.address
          );

          console.log("MultiEventContract client configured successfully");
          setIsContractConfigured(true);
          setTransactionError(null);
        } catch (error) {
          console.error("Failed to initialize event client:", error);
          console.error(
            "Error details:",
            error instanceof Error ? error.message : String(error)
          );
          console.error(
            "Error stack:",
            error instanceof Error ? error.stack : "No stack trace"
          );
          setTransactionError(
            `Failed to initialize smart contract client: ${
              error instanceof Error ? error.message : String(error)
            }`
          );
          setIsContractConfigured(false);
        }
      } else {
        console.log("No connected wallet, setting contract as not configured");
        setIsContractConfigured(false);
      }
    };

    initializeEventClient();
  }, [connectedWallet]);

  const handleWalletConnect = (wallet: ConnectedWallet) => {
    setConnectedWallet(wallet);
    setTransactionError(null);
  };

  const handleWalletDisconnect = () => {
    setConnectedWallet(undefined);
    setIsContractConfigured(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreatingEvent(true);
    setTransactionError(null);

    try {
      // Check if wallet is connected
      if (!connectedWallet || !connectedWallet.activeAccount) {
        throw new Error("Please connect your wallet first");
      }

      // Ensure we have an event client
      if (!isContractConfigured) {
        throw new Error("Smart contract client not initialized");
      }

      // Validate form data
      if (!formData.name.trim()) {
        throw new Error("Event name is required");
      }
      if (!formData.date) {
        throw new Error("Event date is required");
      }
      if (!formData.time) {
        throw new Error("Event time is required");
      }
      if (!formData.location.trim()) {
        throw new Error("Event location is required");
      }

      // Convert date/time to timestamp (Unix timestamp in seconds)
      const dateTimeString = `${formData.date}T${formData.time}`;
      const dateObj = new Date(dateTimeString);

      console.log("Date/time validation:", {
        formDate: formData.date,
        formTime: formData.time,
        dateTimeString,
        dateObj,
        isValidDate: !isNaN(dateObj.getTime()),
      });

      if (isNaN(dateObj.getTime())) {
        throw new Error(`Invalid date/time: ${dateTimeString}`);
      }

      const eventTimestamp = Math.floor(dateObj.getTime() / 1000);
      const eventCapacity = formData.capacity
        ? parseInt(formData.capacity, 10)
        : 1000;

      console.log("Event parameters:", {
        name: formData.name,
        eventTimestamp,
        location: formData.location,
        eventCapacity,
        isTimestampValid: !isNaN(eventTimestamp),
        isCapacityValid: !isNaN(eventCapacity),
      });

      // Import and create event on blockchain using the MultiEventContract
      const { createMultiEvent } = await import(
        "../../../reputix-contracts/smart_contracts/multi_event_contract/frontend-client"
      );
      const result = await createMultiEvent(
        formData.name,
        eventTimestamp,
        formData.location,
        eventCapacity
      );

      console.log("Event created on blockchain! Transaction result:", result);

      // Call the original onCreateEvent callback with all form data
      onCreateEvent({
        ...formData,
        capacity: formData.capacity
          ? parseInt(formData.capacity, 10)
          : undefined,
        badgeImage: badgeImage || undefined,
        eventImage: eventImage || undefined,
        skillTags:
          formData.skillTags.length > 0 ? formData.skillTags : undefined,
      });
    } catch (error) {
      console.error("Failed to create event:", error);
      setTransactionError(
        error instanceof Error
          ? error.message
          : "Failed to create event on blockchain"
      );
    } finally {
      setIsCreatingEvent(false);
    }
  };

  const generateDescription = () => {
    if (!formData.description.trim()) return;
    setIsGeneratingDescription(true);
    setTimeout(() => {
      const enhanced = `${formData.description}\n\nJoin us for an immersive experience where you'll connect with industry leaders, explore cutting-edge topics, and gain hands-on skills. This event is designed to foster collaboration and innovation.`;
      setFormData((prev) => ({ ...prev, description: enhanced }));
      setIsGeneratingDescription(false);
    }, 1500);
  };

  // Handles the actual file selection and creates a preview URL
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setter(previewUrl);
    }
  };

  const addSkillTag = () => {
    const trimmedTag = newSkillTag.trim();
    if (trimmedTag && !formData.skillTags.includes(trimmedTag)) {
      setFormData((prev) => ({
        ...prev,
        skillTags: [...prev.skillTags, trimmedTag],
      }));
      setNewSkillTag("");
    }
  };

  const removeSkillTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      skillTags: prev.skillTags.filter((tag) => tag !== tagToRemove),
    }));
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Create New Event
          </h1>
          <p className="text-gray-400 text-lg">
            Fill out the details below to set up your next event.
          </p>
        </motion.div>

        <form
          onSubmit={handleSubmit}
          className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10"
            >
              <h2 className="text-2xl font-semibold text-white mb-6">
                Event Details
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Event Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      console.log("Input change:", e.target.value); // Debug log
                      setFormData((p) => ({ ...p, name: e.target.value }));
                    }}
                    placeholder="e.g., Web3 Developer Summit"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, date: e.target.value }))
                      }
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, time: e.target.value }))
                      }
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, location: e.target.value }))
                    }
                    placeholder="e.g., Online or San Francisco, CA"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                    placeholder="Describe what your event is about..."
                    required
                  />
                  <button
                    type="button"
                    onClick={generateDescription}
                    disabled={isGeneratingDescription || !formData.description}
                    className="mt-2 flex items-center space-x-2 text-sm text-gray-400 hover:text-white disabled:text-gray-600 transition-colors"
                  >
                    <Sparkles size={14} />
                    <span>
                      {isGeneratingDescription
                        ? "Generating..."
                        : "Enhance with AI"}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10"
            >
              <h2 className="text-2xl font-semibold text-white mb-6">
                Branding
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Event Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Event Image (Banner)
                  </label>
                  <input
                    type="file"
                    ref={eventImageInputRef}
                    onChange={(e) => handleFileChange(e, setEventImage)}
                    style={{ display: "none" }}
                    accept="image/*"
                  />
                  <div className="aspect-[16/9] bg-white/5 rounded-lg border-2 border-dashed border-white/10 flex items-center justify-center relative overflow-hidden">
                    {eventImage ? (
                      <>
                        <img
                          src={eventImage}
                          alt="Event banner preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setEventImage(null)}
                          className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-black transition-all"
                        >
                          <X size={16} />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => eventImageInputRef.current?.click()}
                        className="text-center text-gray-400 hover:text-white p-4"
                      >
                        <Upload size={24} className="mx-auto mb-2" />
                        <span className="text-sm">Upload Banner</span>
                      </button>
                    )}
                  </div>
                </div>
                {/* Badge Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Event Logo / Badge
                  </label>
                  <input
                    type="file"
                    ref={badgeImageInputRef}
                    onChange={(e) => handleFileChange(e, setBadgeImage)}
                    style={{ display: "none" }}
                    accept="image/*"
                  />
                  <div className="aspect-square bg-white/5 rounded-lg border-2 border-dashed border-white/10 flex items-center justify-center relative overflow-hidden">
                    {badgeImage ? (
                      <>
                        <img
                          src={badgeImage}
                          alt="Event logo preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setBadgeImage(null)}
                          className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-black transition-all"
                        >
                          <X size={16} />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => badgeImageInputRef.current?.click()}
                        className="text-center text-gray-400 hover:text-white p-4"
                      >
                        <Image size={24} className="mx-auto mb-2" />
                        <span className="text-sm">Upload Logo</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10 sticky top-24"
            >
              <h2 className="text-2xl font-semibold text-white mb-6">
                Settings
              </h2>

              {/* Error Display */}
              {transactionError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6">
                  <p className="text-red-400 text-sm">{transactionError}</p>
                </div>
              )}

              {/* Wallet Connection Status */}
              {!connectedWallet && (
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
                  <p className="text-yellow-400 text-sm">
                    Wallet connection required for blockchain event creation
                  </p>
                </div>
              )}

              <div className="space-y-6">
                {/* Ticket Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Ticket Type
                  </label>
                  <div className="flex bg-white/5 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({ ...p, ticketType: "free" }))
                      }
                      className={`w-1/2 py-2 text-sm rounded-md transition-colors ${
                        formData.ticketType === "free"
                          ? "bg-white text-black font-semibold"
                          : "text-gray-300"
                      }`}
                    >
                      Free
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({ ...p, ticketType: "paid" }))
                      }
                      className={`w-1/2 py-2 text-sm rounded-md transition-colors ${
                        formData.ticketType === "paid"
                          ? "bg-white text-black font-semibold"
                          : "text-gray-300"
                      }`}
                    >
                      Paid
                    </button>
                  </div>
                </div>

                {/* Require Approval */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-300 flex items-center space-x-2">
                    <Shield size={16} />
                    <span>Require Approval</span>
                  </label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.requireApproval}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          requireApproval: e.target.checked,
                        }))
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {/* Capacity */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Capacity
                  </label>
                  <input
                    type="number"
                    value={formData.capacity}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, capacity: e.target.value }))
                    }
                    placeholder="Unlimited"
                    min="1"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 placeholder-gray-500 focus:outline-none"
                  />
                </div>

                {/* Skill Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Skills & Topics
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newSkillTag}
                      onChange={(e) => setNewSkillTag(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && (e.preventDefault(), addSkillTag())
                      }
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm placeholder-gray-500 focus:outline-none"
                      placeholder="Add a skill..."
                    />
                    <button
                      type="button"
                      onClick={addSkillTag}
                      className="bg-white/10 text-white px-4 rounded-lg text-sm font-semibold hover:bg-white/20"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.skillTags.map((tag) => (
                      <motion.div
                        key={tag}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white/10 text-gray-200 px-2.5 py-1 rounded-full text-sm flex items-center space-x-1.5"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => removeSkillTag(tag)}
                          className="text-gray-400 hover:text-white"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Wallet Connection */}
              <div className="mb-6">
                <WalletConnection
                  onWalletConnect={handleWalletConnect}
                  onWalletDisconnect={handleWalletDisconnect}
                  connectedWallet={connectedWallet}
                />

                {/* Debug Info */}
                {process.env.NODE_ENV === "development" && (
                  <div className="mt-2 p-2 bg-gray-800 rounded text-xs text-gray-400">
                    <div>
                      Wallet Connected: {connectedWallet ? "Yes" : "No"}
                    </div>
                    <div>
                      Wallet Address:{" "}
                      {connectedWallet?.activeAccount?.address || "None"}
                    </div>
                    <div>
                      Contract Configured: {isContractConfigured ? "Yes" : "No"}
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isCreatingEvent}
                whileHover={{ scale: isCreatingEvent ? 1 : 1.05 }}
                whileTap={{ scale: isCreatingEvent ? 1 : 0.95 }}
                className={`w-full px-6 py-3 mt-8 rounded-full font-semibold text-lg transition-all ${
                  isCreatingEvent
                    ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                {isCreatingEvent ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating Event on Blockchain...</span>
                  </div>
                ) : connectedWallet ? (
                  "Create Event on Blockchain"
                ) : (
                  "Connect Wallet & Create Event"
                )}
              </motion.button>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
