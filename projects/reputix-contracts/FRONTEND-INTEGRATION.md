# Frontend Integration Guide for EventContract

## 📋 Summary

Your EventContract is deployed on Algorand TestNet:

- **App ID**: `745914731`
- **Contract Address**: `JNNHWSKTKFU25AXD3WBRUW24QYBZWZDWL26AT32EN53F2WRASM6TZ7V4XI`
- **Network**: TestNet
- **Status**: ✅ Ready for use

## 🚀 Quick Integration Steps

### 1. Install Dependencies in Your Frontend

```bash
npm install @algorandfoundation/algokit-utils
```

### 2. Copy Contract Client

Copy these files from your contract artifacts to your frontend:

```
smart_contracts/artifacts/event_contract/EventContractClient.ts
smart_contracts/event_contract/frontend-client.ts (optional helper)
```

### 3. Update the React Component

Copy the `CreateEventComponent-Frontend.tsx` to your frontend and:

1. **Update the imports** (uncomment the lines at the top):

```typescript
import { EventContractFactory } from "./path/to/EventContractClient";
import { AlgorandClient } from "@algorandfoundation/algokit-utils";
```

2. **Replace wallet connection** with your preferred wallet:

```typescript
// Example with Pera Wallet
import { PeraWalletConnect } from "@perawallet/connect";

const connectWallet = async () => {
  const peraWallet = new PeraWalletConnect();
  const accounts = await peraWallet.connect();
  setWalletAccount({ addr: accounts[0] });
};
```

3. **Uncomment the blockchain interaction code** in `checkExistingEvent` and `createEvent` functions.

### 4. Environment Setup

Create a `.env` file in your frontend:

```env
NEXT_PUBLIC_ALGORAND_NETWORK=testnet
NEXT_PUBLIC_CONTRACT_APP_ID=745914731
```

## 🔧 Code Templates

### Basic Event Creation Function

```typescript
const createEventOnBlockchain = async (eventData: { name: string; date: string; location: string; capacity: number }) => {
  const algorand = AlgorandClient.testNet();
  const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
    defaultSender: walletAccount.addr,
  });

  const appClient = factory.getAppClientById({ appId: 745914731n });

  const response = await appClient.send.createEvent({
    args: {
      name: eventData.name,
      date: Math.floor(new Date(eventData.date).getTime() / 1000),
      location: eventData.location,
      capacity: eventData.capacity,
    },
  });

  return response.transaction.txID();
};
```

### Read Event Details Function

```typescript
const getEventDetails = async () => {
  const algorand = AlgorandClient.testNet();
  const factory = algorand.client.getTypedAppFactory(EventContractFactory, {
    defaultSender: walletAccount.addr,
  });

  const appClient = factory.getAppClientById({ appId: 745914731n });
  const response = await appClient.send.getEventDetails({ args: [] });

  return {
    name: response.return[0],
    date: new Date(Number(response.return[1]) * 1000),
    location: response.return[2],
    capacity: response.return[3],
  };
};
```

## 🎯 Key Points

### Contract Rules

- ✅ **One event per contract**: Each deployed contract can only have one event
- ✅ **Organizer only**: Only the account that deployed the contract can create events
- ✅ **Immutable**: Once created, event details cannot be changed (only deleted and redeployed)

### Error Handling

```typescript
try {
  const txId = await createEventOnBlockchain(eventData);
  console.log("Success! Transaction:", txId);
} catch (error) {
  if (error.message.includes("already been created")) {
    console.log("Event already exists for this contract");
  } else if (error.message.includes("Only the organizer")) {
    console.log("Only the organizer can create events");
  } else {
    console.log("Transaction failed:", error.message);
  }
}
```

### Wallet Integration Options

- **Pera Wallet**: `@perawallet/connect`
- **Defly Wallet**: `@blockshake/defly-connect`
- **WalletConnect**: `@walletconnect/client`

## 📱 Usage Flow

1. **User connects wallet** → Verify they're the organizer
2. **Fill event form** → Validate inputs client-side
3. **Submit to blockchain** → Sign transaction with wallet
4. **Confirm transaction** → Display transaction ID
5. **Update UI** → Show created event details

## 🔍 Testing

### TestNet Faucet

Get TestNet ALGO: https://bank.testnet.algorand.network/

### Verify on Explorer

Check your transactions: https://testnet.algoexplorer.io/application/745914731

## 📝 Next Steps

1. Copy the component to your frontend
2. Install dependencies and update imports
3. Integrate your preferred wallet
4. Test with TestNet
5. Deploy to MainNet when ready

Your smart contract is production-ready! 🎉
