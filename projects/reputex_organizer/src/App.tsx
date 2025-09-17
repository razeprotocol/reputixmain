import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "./components/Header";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { CreateEvent } from "./pages/CreateEvent";
import { EventManagement } from "./pages/EventManagement";
import { DiscoverPage } from "./pages/DiscoverPage";
import { EventDetailsPage } from "./pages/EventDetailsPage";
import { ProfilePage } from "./pages/Profile";
import { WalletModal } from "./components/WalletModal";

export type Page =
  | "landing"
  | "dashboard"
  | "create-event"
  | "event-management"
  | "discover"
  | "profile";

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  participants: number;
  capacity?: number;
  ticketType: "free" | "paid";
  requireApproval: boolean;
  badgeImage?: string;
  eventImage?: string;
  skillTags?: string[];
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [viewingEventId, setViewingEventId] = useState<string | null>(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  // connectedWallet follows the simple shape used across components (string address)
  const [connectedWallet, setConnectedWallet] = useState<string | null>(null);

  // Keep track of a more detailed connected wallet object for UI components if needed
  // Note: detailed wallet metadata is not used yet; remove until needed

  const [events, setEvents] = useState<Event[]>([
    {
      id: "1",
      name: "Decentralized AI Summit 2025",
      date: "2025-10-22",
      time: "09:00",
      location: "Virtual Event",
      description:
        "Explore the intersection of artificial intelligence and blockchain...",
      participants: 150,
      capacity: 500,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/1.jpg",
      skillTags: ["AI", "Blockchain", "DeSci"],
    },
    {
      id: "2",
      name: "Advanced ZK-Proof Workshop",
      date: "2025-11-05",
      time: "13:00",
      location: "New York, NY",
      description:
        "A hands-on workshop for developers looking to master Zero-Knowledge proofs...",
      participants: 45,
      capacity: 80,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/2.jpg",
      skillTags: ["ZK-Proofs", "Cryptography", "Ethereum"],
    },
    {
      id: "3",
      name: "Web3 Gaming & Metaverse Expo",
      date: "2025-11-18",
      time: "10:00",
      location: "Los Angeles, CA",
      description: "Discover the next generation of on-chain gaming...",
      participants: 320,
      capacity: 1000,
      ticketType: "paid",
      requireApproval: false,
      eventImage: "/events/3.jpg",
      skillTags: ["Gaming", "Metaverse", "NFTs"],
    },
    {
      id: "4",
      name: "Intro to Solidity Bootcamp",
      date: "2025-12-01",
      time: "18:00",
      location: "Online",
      description:
        "A beginner-friendly bootcamp for aspiring blockchain engineers...",
      participants: 88,
      capacity: 200,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/4.jpg",
      skillTags: ["Solidity", "Smart Contracts", "Beginner"],
    },
    {
      id: "5",
      name: "DeFi Security Conference",
      date: "2026-01-15",
      time: "09:30",
      location: "London, UK",
      description:
        "A critical conference focusing on DeFi security and best practices...",
      participants: 210,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/5.jpg",
      skillTags: ["DeFi", "Security", "Auditing"],
    },
    {
      id: "6",
      name: "Building Modular Blockchains",
      date: "2026-02-10",
      time: "11:00",
      location: "Virtual Event",
      description: "Learn about the future of blockchain architecture...",
      participants: 175,
      capacity: 600,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/6.jpg",
      skillTags: ["Modular Blockchains", "Celestia", "Rollups"],
    },
    {
      id: "7",
      name: "Decentralized Identity and SSI",
      date: "2026-03-05",
      time: "14:30",
      location: "New York City",
      description:
        "Explore Self-Sovereign Identity (SSI) and its role in digital identity...",
      participants: 210,
      capacity: 300,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/7.jpg",
      skillTags: ["Decentralized Identity", "SSI"],
    },
    {
      id: "8",
      name: "Introduction to zk-SNARKs",
      date: "2026-04-12",
      time: "10:00",
      location: "Virtual Event",
      description: "A beginner-friendly workshop on Zero-Knowledge proofs...",
      participants: 850,
      capacity: 1000,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/8.jpg",
      skillTags: ["Zero-Knowledge", "Cryptography"],
    },
    {
      id: "9",
      name: "DeFi Protocols and Liquidity Mining",
      date: "2026-05-20",
      time: "09:00",
      location: "London",
      description: "Deep dive into protocols like Uniswap and Aave...",
      participants: 120,
      capacity: 250,
      ticketType: "paid",
      requireApproval: false,
      eventImage: "/events/9.jpg",
      skillTags: ["DeFi", "Liquidity Mining"],
    },
    {
      id: "10",
      name: "The Rise of Web3 Gaming",
      date: "2026-06-15",
      time: "18:00",
      location: "Virtual Event",
      description: "An interactive discussion on blockchain in video games...",
      participants: 450,
      capacity: 500,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/10.jpg",
      skillTags: ["Web3 Gaming", "NFTs"],
    },
    {
      id: "11",
      name: "Cross-Chain Interoperability",
      date: "2026-07-28",
      time: "15:00",
      location: "San Francisco",
      description:
        "Examine challenges and solutions for blockchain communication...",
      participants: 95,
      capacity: 200,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/11.jpg",
      skillTags: ["Interoperability", "Bridges"],
    },
    {
      id: "12",
      name: "DAOs and Decentralized Governance",
      date: "2026-08-01",
      time: "13:00",
      location: "Virtual Event",
      description: "Understand the structure and function of DAOs...",
      participants: 380,
      capacity: 400,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/12.jpg",
      skillTags: ["DAOs", "Governance", "Web3"],
    },
    // ... keep the canonical set of events defined above; duplicates removed
    {
      id: "2",
      name: "Advanced ZK-Proof Workshop",
      date: "2025-11-05",
      time: "13:00",
      location: "New York, NY",
      description:
        "A hands-on workshop for developers looking to master Zero-Knowledge proofs. Dive deep into Circom, Noir, and practical applications for private transactions and identity.",
      participants: 45,
      capacity: 80,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/2.jpg",
      skillTags: ["ZK-Proofs", "Cryptography", "Ethereum"],
    },
    {
      id: "3",
      name: "Web3 Gaming & Metaverse Expo",
      date: "2025-11-18",
      time: "10:00",
      location: "Los Angeles, CA",
      description:
        "Discover the next generation of on-chain gaming, digital ownership, and interoperable metaverses. Connect with top studios and developers.",
      participants: 320,
      capacity: 1000,
      ticketType: "paid",
      requireApproval: false,
      eventImage: "/events/3.jpg",
      skillTags: ["Gaming", "Metaverse", "NFTs"],
    },
    {
      id: "4",
      name: "Intro to Solidity Bootcamp",
      date: "2025-12-01",
      time: "18:00",
      location: "Online",
      description:
        "A beginner-friendly bootcamp designed to take you from zero to hero in Solidity smart contract development. Perfect for aspiring blockchain engineers.",
      participants: 88,
      capacity: 200,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/4.jpg",
      skillTags: ["Solidity", "Smart Contracts", "Beginner"],
    },
    {
      id: "5",
      name: "DeFi Security Conference",
      date: "2026-01-15",
      time: "09:30",
      location: "London, UK",
      description:
        "A critical conference for developers and auditors focusing on DeFi security, exploit prevention, and best practices for securing user funds.",
      participants: 210,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/5.jpg",
      skillTags: ["DeFi", "Security", "Auditing"],
    },
    {
      id: "6",
      name: "Building Modular Blockchains",
      date: "2026-02-10",
      time: "11:00",
      location: "Virtual Event",
      description:
        "Learn about the future of blockchain architecture with a focus on modular designs, data availability layers, and specialized execution environments.",
      participants: 175,
      capacity: 600,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/6.jpg",
      skillTags: ["Modular Blockchains", "Celestia", "Rollups"],
    },

    {
      id: "7",
      name: "Decentralized Identity and SSI",
      date: "2026-03-05",
      time: "14:30",
      location: "New York City",
      description:
        "Explore Self-Sovereign Identity (SSI) and its role in building decentralized digital identity solutions. Dive into protocols, challenges, and real-world applications.",
      participants: 210,
      capacity: 300,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/7.jpg",
      skillTags: ["Decentralized Identity", "SSI", "Verifiable Credentials"],
    },
    {
      id: "8",
      name: "Introduction to zk-SNARKs",
      date: "2026-04-12",
      time: "10:00",
      location: "Virtual Event",
      description:
        "A beginner-friendly workshop on Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge. Understand the core concepts, use cases, and how they enhance privacy.",
      participants: 850,
      capacity: 1000,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/8.jpg",
      skillTags: ["Zero-Knowledge Proofs", "Cryptography", "Privacy"],
    },
    {
      id: "9",
      name: "DeFi Protocols and Liquidity Mining",
      date: "2026-05-20",
      time: "09:00",
      location: "London",
      description:
        "Deep dive into the world of Decentralized Finance (DeFi), covering key protocols like Uniswap and Aave, yield farming, and the economics of liquidity mining.",
      participants: 120,
      capacity: 250,
      ticketType: "paid",
      requireApproval: false,
      eventImage: "/events/9.jpg",
      skillTags: ["DeFi", "Liquidity Mining", "Smart Contracts"],
    },
    {
      id: "10",
      name: "The Rise of Web3 Gaming",
      date: "2026-06-15",
      time: "18:00",
      location: "Virtual Event",
      description:
        "An interactive discussion on the integration of blockchain technology into video games, including NFTs, play-to-earn models, and the future of digital ownership.",
      participants: 450,
      capacity: 500,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/10.jpg",
      skillTags: ["Web3 Gaming", "NFTs", "Play-to-Earn"],
    },
    {
      id: "11",
      name: "Cross-Chain Interoperability",
      date: "2026-07-28",
      time: "15:00",
      location: "San Francisco",
      description:
        "Examine the challenges and solutions for enabling communication between different blockchains. Topics include bridges, Polkadot, and Cosmos ecosystems.",
      participants: 95,
      capacity: 200,
      ticketType: "paid",
      requireApproval: true,
      eventImage: "/events/11.jpg",
      skillTags: ["Interoperability", "Polkadot", "Cosmos"],
    },
    {
      id: "12",
      name: "DAOs and Decentralized Governance",
      date: "2026-08-01",
      time: "13:00",
      location: "Virtual Event",
      description:
        "Understand the structure and function of Decentralized Autonomous Organizations (DAOs), voting mechanisms, and the future of community-led governance.",
      participants: 380,
      capacity: 400,
      ticketType: "free",
      requireApproval: false,
      eventImage: "/events/12.jpg",
      skillTags: ["DAOs", "Governance", "Web3"],
    },
  ]);

  const handleCreateEvent = (eventData: Omit<Event, "id" | "participants">) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
      participants: 0,
    };
    setEvents((prevEvents) => [...prevEvents, newEvent]);
    setCurrentPage("dashboard");
  };

  const handleConnectWallet = (address: string) => {
    setConnectedWallet(address);
    setIsWalletModalOpen(false);
  };

  const handleDisconnectWallet = () => {
    setConnectedWallet(null);
    setCurrentPage("landing");
  };

  const handleViewEvent = (eventId: string) => {
    setCurrentPage("discover"); // Ensure we're on a page that can show details
    setViewingEventId(eventId);
  };

  const renderCurrentPage = () => {
    const selectedEventForManagement = events.find(
      (e) => e.id === selectedEventId
    );
    const selectedEventForDetails = events.find((e) => e.id === viewingEventId);

    if (selectedEventForDetails) {
      return (
        <EventDetailsPage
          event={selectedEventForDetails}
          onBack={() => setViewingEventId(null)}
        />
      );
    }

    switch (currentPage) {
      case "landing":
        return (
          <LandingPage
            events={events}
            onCreateEvent={() => setCurrentPage("create-event")}
            onExploreEvents={() => setCurrentPage("discover")}
            onViewEvent={handleViewEvent}
            onConnectWallet={() => setIsWalletModalOpen(true)}
            connectedWallet={connectedWallet}
          />
        );
      case "dashboard":
        return (
          <Dashboard
            events={events}
            onCreateEvent={() => setCurrentPage("create-event")}
            onManageEvent={(id) => {
              setSelectedEventId(id);
              setCurrentPage("event-management");
            }}
          />
        );
      case "create-event":
        return (
          <CreateEvent
            onCreateEvent={handleCreateEvent}
            onBack={() => setCurrentPage("dashboard")}
          />
        );
      case "discover":
        return <DiscoverPage events={events} onViewEvent={handleViewEvent} />;
      case "event-management":
        return selectedEventForManagement ? (
          <EventManagement
            event={selectedEventForManagement}
            onBack={() => setCurrentPage("dashboard")}
          />
        ) : (
          <Dashboard
            events={events}
            onCreateEvent={() => setCurrentPage("create-event")}
            onManageEvent={(id) => {
              setSelectedEventId(id);
              setCurrentPage("event-management");
            }}
          />
        );

      // --- ADDED: RENDER CASE FOR PROFILE PAGE ---
      case "profile": {
        // Default data for a user profile before it's saved in localStorage
        const initialUserProfile = {
          name: "Alex Johnson",
          walletAddress: connectedWallet || "Not Connected",
          reputation: 87,
          bio: "Web3 developer and DAO contributor focused on building decentralized futures. Passionate about open-source and community governance.",
        };
        // In a real app, credentials and past events would be fetched based on the user's wallet
        const userCredentials = events.slice(0, 3).map((e) => ({
          id: e.id,
          eventName: e.name,
          date: e.date,
          imageUrl: e.eventImage || "",
        }));
        const userPastEvents = events.filter(
          (e) => new Date(e.date) < new Date()
        );

        return (
          <ProfilePage
            user={initialUserProfile}
            credentials={userCredentials}
            pastEvents={userPastEvents}
            onNavigateToEvent={handleViewEvent}
            onDisconnectWallet={handleDisconnectWallet}
          />
        );
      }

      default:
        return (
          <LandingPage
            events={events}
            onCreateEvent={() => {}}
            onExploreEvents={() => {}}
            onViewEvent={() => {}}
            onConnectWallet={() => {}}
            connectedWallet={null}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white selection:bg-white/20">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div
          animate={{
            x: ["-20%", "20%", "-20%"],
            y: ["-20%", "20%", "-20%"],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl opacity-50"
        />
        <motion.div
          animate={{
            x: ["20%", "-20%", "20%"],
            y: ["20%", "-20%", "20%"],
            rotate: [0, -180, -360],
          }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl opacity-50"
        />
      </div>

      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          setViewingEventId(null);
          setSelectedEventId(null);
        }}
        connectedWallet={connectedWallet}
        onConnectWallet={() => setIsWalletModalOpen(true)}
        onDisconnectWallet={handleDisconnectWallet}
        docsUrl="https://reputix.gitbook.io/reputix-docs/"
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${viewingEventId}-${selectedEventId}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onWalletConnected={(address: string) => {
          if (address) {
            handleConnectWallet(address);
          } else {
            // disconnected
            handleDisconnectWallet();
          }
        }}
      />
    </div>
  );
}

export default App;
