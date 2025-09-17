# Copilot Instructions for RepuTix Smart Contracts

This is an AlgoKit-based Algorand smart contract project for event participation verification.

## Architecture Overview

This project implements NFT-gated event check-in smart contracts using Algorand's Python equivalent TypeScript framework. The core pattern is one contract per event, where participants must own specific NFT badges to prove attendance.

### Key Components

- **`smart_contracts/index.ts`**: Auto-discovery deployment orchestrator that dynamically imports all `deploy-config.ts` files from subdirectories
- **Contract Pattern**: Each subdirectory under `smart_contracts/` represents a deployable contract with:
  - `contract.algo.ts`: Contract implementation using TEALScript (@algorandfoundation/tealscript)
  - `deploy-config.ts`: Deployment configuration and client usage examples
- **Generated Artifacts**: Client code auto-generated in `smart_contracts/artifacts/` via AlgoKit

## Development Workflows

### Build System

```bash
npm run build  # Compiles contracts + generates TypeScript clients
npm run deploy # Deploy with hot-reload (development)
npm run deploy:ci # One-time deploy (production)
```

The build process:

1. `algokit compile ts smart_contracts --output-source-map --out-dir artifacts`
2. `algokit generate client smart_contracts/artifacts --output {app_spec_dir}/{contract_name}Client.ts`

### Testing Infrastructure

Use VS Code tasks for LocalNet management:

- "Start AlgoKit LocalNet" - Spins up local Algorand node
- "Build contracts (+ LocalNet)" - Builds with LocalNet dependency
- "Reset AlgoKit LocalNet" - Clean slate for testing

### Contract Addition Pattern

To add new contracts:

1. Create `smart_contracts/{contract_name}/` directory
2. Add `contract.algo.ts` (TEALScript contract)
3. Add `deploy-config.ts` (deployment logic)
4. The deployment orchestrator auto-discovers and includes it

## Project-Specific Conventions

### TEALScript Contract Structure

Follow the `EventCheckIn` pattern in `hello_world/contract.algo.ts`:

- Use `GlobalState<T>` for contract-wide data (organizer, config)
- Use `LocalState<T>` for per-participant data (check-in status)
- Security checks via `assert()` statements with descriptive messages
- Asset holdings verification: `App.state.getAssetHolding(account, assetId)`

### Deployment Configuration

In each `deploy-config.ts`:

```typescript
// Use AlgorandClient.fromEnvironment() for network abstraction
const algorand = AlgorandClient.fromEnvironment();
const deployer = await algorand.account.fromEnvironment("DEPLOYER");

// Get typed factory from generated client
const factory = algorand.client.getTypedAppFactory(ContractFactory, {
  defaultSender: deployer.addr,
});

// Deploy with update strategy
const { appClient } = await factory.deploy({
  onUpdate: "append",
  onSchemaBreak: "append",
});
```

### Environment Setup

- Requires Node.js >=22.0, npm >=9.0
- Uses `DEPLOYER_MNEMONIC` environment variable for deployment accounts
- AlgoKit configuration in `.algokit.toml` defines project type and artifact paths

## Integration Points

### AlgoKit CLI Integration

- `algokit localnet start|stop|reset` for local development
- `algokit task analyze` for TEAL security auditing (configured to exclude common non-production patterns)
- `algokit compile` and `algokit generate` handle the build pipeline

### Client Generation

Generated clients in `artifacts/{contract_name}/` provide:

- Type-safe method calls (`appClient.send.methodName()`)
- Automatic transaction composition
- Return value handling for contract methods

### State Management Patterns

- Global state for contract configuration (immutable after creation)
- Local state for participant-specific data (requires opt-in)
- Asset verification through `App.state.getAssetHolding()` for NFT ownership checks

## Security Considerations

Always implement these security patterns:

- Verify asset holdings before state changes
- Use `assert()` with descriptive error messages
- Check local state to prevent duplicate actions
- Restrict administrative functions to authorized accounts (organizer pattern)
