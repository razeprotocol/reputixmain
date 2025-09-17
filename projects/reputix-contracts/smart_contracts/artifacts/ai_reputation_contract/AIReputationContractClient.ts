/* eslint-disable */
// Minimal generated client placeholder for AIReputationContract
// This file is a lightweight shim so deploy and frontend code can import a typed factory.
import { AppFactory as _AppFactory } from "@algorandfoundation/algokit-utils/types/app-factory";
import { AppClient as _AppClient } from "@algorandfoundation/algokit-utils/types/app-client";
import { AlgorandClient } from "@algorandfoundation/algokit-utils/types/algorand-client";

// Minimal APP_SPEC placeholder so higher-level code can read it if needed
// Embedded ARC-56 spec generated from compilation (provides approval/clear TEAL and metadata)
export const APP_SPEC = {
  "name": "AIReputationContract",
  "structs": {},
  "methods": [
    { "name": "createApplication", "args": [], "returns": { "type": "void" }, "actions": { "create": ["NoOp"], "call": [] }, "readonly": false, "desc": "Initialize the application", "events": [], "recommendations": {} },
    { "name": "updateReputation", "args": [{ "type": "account", "name": "subjectAddr", "desc": "The subject address to set as featured" }, { "type": "uint64", "name": "score", "desc": "The reputation score (uint64)" }], "returns": { "type": "void" }, "actions": { "create": [], "call": ["NoOp"] }, "readonly": false, "desc": "Update the reputation for the featured subject.\nOnly the admin can set or update the featured subject and its reputation.", "events": [], "recommendations": {} },
    { "name": "getReputation", "args": [], "returns": { "type": "uint64" }, "actions": { "create": [], "call": ["NoOp"] }, "readonly": false, "desc": "Get the featured subject reputation score", "events": [], "recommendations": {} },
    { "name": "deleteApplication", "args": [], "returns": { "type": "void" }, "actions": { "create": [], "call": ["DeleteApplication"] }, "readonly": false, "desc": "Delete application: only admin", "events": [], "recommendations": {} }
  ],
  "arcs": [22, 28],
  "desc": "AI Reputation Contract\n- Deployer/admin sets initial parameters at creation\n- Tracks reputations for subjects (by address) using a simple mapping via global state keys (limited)\n- Provides methods to create the application, update a subject's reputation, and read reputation\n\nNote: This simplified example stores a single \"featured\" subject in global state.\nProduction systems should use boxes or more advanced indexing to store many entries.",
  "networks": {},
  "state": {
    "schema": { "global": { "ints": 2, "bytes": 2 }, "local": { "ints": 0, "bytes": 0 } },
    "keys": { "global": { "admin": { "keyType": "AVMString", "valueType": "address", "key": "YWRtaW4=", "desc": "Contract admin (deployer)" }, "updateCounter": { "keyType": "AVMString", "valueType": "AVMUint64", "key": "dXBkYXRlQ291bnRlcg==", "desc": "Counter for updates" }, "subject": { "keyType": "AVMString", "valueType": "address", "key": "c3ViamVjdA==", "desc": "Featured subject address (for demo)" }, "reputation": { "keyType": "AVMString", "valueType": "AVMUint64", "key": "cmVwdXRhdGlvbg==", "desc": "Reputation score for the featured subject" } }, "local": {}, "box": {} },
  "maps": { "global": {}, "local": {}, "box": {} },
  "bareActions": { "create": [], "call": [] },
  "sourceInfo": { "approval": { "sourceInfo": [ { "pc": [85], "errorMessage": "OnCompletion is not DeleteApplication" }, { "pc": [97, 119, 141], "errorMessage": "OnCompletion is not NoOp" }, { "pc": [208], "errorMessage": "Only admin can delete the application" }, { "pc": [169], "errorMessage": "Only admin can update reputations" }, { "pc": [145], "errorMessage": "can only call when creating" }, { "pc": [88, 100, 122], "errorMessage": "can only call when not creating" }, { "pc": [167, 189, 199, 206], "errorMessage": "check GlobalState exists" } ], "pcOffsetMethod": "none" }, "clear": { "sourceInfo": [], "pcOffsetMethod": "none" } },
  "source": {
    "approval": "I3ByYWdtYSB2ZXJzaW9uIDEwCiNwcmFnbWEgdHlwZXRyYWNrIGZhbHNlCgovLyBAYWxnb3JhbmRmb3VuZGF0aW9uL2FsZ29yYW5kLXR5cGVzY3JpcHQvYXJjNC9pbmRleC5kLnRzOjpDb250cmFjdC5hcHByb3ZhbFByb2dyYW0oKSAtPiB1aW50NjQ6Cm1haW46CiAgICBpbnRjYmxvY2sgMCAxCiAgICBieXRlY2Jsb2NrICJhZG1pbiIgInVwZGF0ZUNvdW50ZXIiICJyZXB1dGF0aW9uIgogICAgLy8gc21hcnRfY29udHJhY3RzL2FpX3JlcHV0YXRpb25fY29udHJhY3QvY29udHJhY3QuYWxnby50czoxMgogICAgLy8gZXhwb3J0IGNsYXNzIEFJUmVwdXRhdGlvbkNvbnRyYWN0IGV4dGVuZHMgQ29udHJhY3QgewogICAgdHhuIE51bUFwcEFyZ3MKICAgIGJ6IG1haW5fYWZ0ZXJfaWZfZWxzZUAxMAogICAgcHVzaGJ5dGVzcyAweGI4NDQ3YjM2IDB4NWU2N2M2YWYgMHhkNzQwNWRiZiAweDI0ODdjMzJjIC8vIG1ldGhvZCAiY3JlYXRlQXBwbGljYXRpb24oKXZvaWQiLCBtZXRob2QgInVwZGF0ZVJlcHV0YXRpb24oYWNjb3VudCx1aW50NjQpdm9pZCIsIG1ldGhvZCAiZ2V0UmVwdXRhdGlvbigpdWludDY0IiwgbWV0aG9kICJkZWxldGVBcHBsaWNhdGlvbigpdm9pZCIKICAgIHR4bmEgQXBwbGljYXRpb25BcmdzIDAKICAgIG1hdGNoIG1haW5fY3JlYXRlQXBwbGljYXRpb25fcm91dGVAMyBtYWluX3VwZGF0ZVJlcHV0YXRpb25fcm91dGVANCBtYWluX2dldFJlcHV0YXRpb25fcm91dGVANSBtYWluX2RlbGV0ZUFwcGxpY2F0aW9uX3JvdXRlQDYKCm1haW5fYWZ0ZXJfaWZfZWxzZUAxMDoKICAgIC8vIHNtYXJ0X2NvbnRyYWN0cy9haV9yZXB1dGF0aW9uX2NvbnRyYWN0L2NvbnRyYWN0LmFsZ28udHM6MTIKICAgIC8vIGV4cG9ydCBjbGFzcyBBSVJlcHV0YXRpb25Db250cmFjdCBleHRlbmRzIENvbnRyYWN0IHsKICAgIGludGNfMCAvLyAwCiAgICByZXR1cm4KCm1haW5fZGVsZXRlQXBwbGljYXRpb25fcm91dGVAMjoKICAgIC8vIHNtYXJ0X2NvbnRyYWN0cy9haV9yZXB1dGF0aW9uX2NvbnRyYWN0L2NvbnRyYWN0LmFsZ28udHM6NjMKICAgIC8vIGRlbGV0ZUFwcGxpY2F0aW9uKCk6IHZvaWQgewogICAgdHhuIE9uQ29tcGxldGlvbgogICAgcHVzaGludCA1IC8vIERlbGV0ZUFwcGxpY2F0aW9uCiAgICA9PQogICAgYXNzZXJ0IC8vIE9uQ29tcGxldGlvbiBpcyBub3QgRGVsZXRlQXBwbGljYXRpb24KICAgIHR4biBBcHBsaWNhdGlvbklECiAgICBhc3NlcnQgLy8gY2FuIG9ubHkgY2FsbCB3aGVuIG5vdCBjcmVhdGluZwogICAgY2FsbHN1YiBkZWxldGVBcHBsaWNhdGlvbgogICAgaW50Y18xIC8vIDEKICAgIHJldHVybgoKbWFpbl9nZXRSZXB1dGF0aW9uX3JvdXRlQDU6CiAgICAvLyBzbWFydF9jb250cmFjdHMvYWlfcmVwdXRhdGlvbl9jb250cmFjdC9jb250cmFjdC5hbGdvLnRzOjU4CiAgICAvLyBnZXRSZXB1dGF0aW9uKCk6IHVpbnQ2NCB7CiAgICB0eG4gT25Db21wbGV0aW9uCiAgICAhCiAgICBhc3NlcnQgLy8gT25Db21wbGV0aW9uIGlzIG5vdCBOb09wCiAgICB0eG4gQXBwbGljYXRpb25JRAogICAgYXNzZXJ0IC8vIGNhbiBvbmx5IGNhbGwgd2hlbiBub3QgY3JlYXRpbmcKICAgIGNhbGxzdWIgZ2V0UmVwdXRhdGlvbgogICAgaXRvYgogICAgcHVzaGJ5dGVzIDB4MTUxZjdjNzUKICAgIHN3YXAKICAgIGNvbmNhdAogICAgbG9nCiAgICBpbnRjXzEgLy8gMQogICAgcmV0dXJuCgptYWluX3VwZGF0ZVJlcHV0YXRpb25fcm91dGVANDoKICAgIC8vIHNtYXJ0X2NvbnRyYWN0cy9haV9yZXB1dGF0aW9uX2NvbnRyYWN0L2NvbnRyYWN0LmFsZ28udHM6MzgKICAgIC8vIHVwZGF0ZVJlcHV0YXRpb24oc3ViamVjdEFkZHI6IEFjY291bnQsIHNjb3JlOiB1aW50NjQpOiB2b2lkIHsKICAgIHR4biBPbkNvbXBsZXRpb24KICAgICEKICAgIGFzc2VydCAvLyBPbkNvbXBsZXRpb24gaXMgbm90IE5vT3AKICAgIHR4biBBcHBsaWNhdGlvbklECiAgICBhc3NlcnQgLy8gY2FuIG9ubHkgY2FsbCB3aGVuIG5vdCBjcmVhdGluZwogICAgLy8gc21hcnRfY29udHJhY3RzL2FpX3JlcHV0YXRpb25fY29udHJhY3QvY29udHJhY3QuYWxnby50czoxMgogICAgLy8gZXhwb3J0IGNsYXNzIEFJUmVwdXRhdGlvbkNvbnRyYWN0IGV4dGVuZHMgQ29udHJhY3QgewogICAgdHhuYSBBcHBsaWNhdGlvbkFyZ3MgMQogICAgYnRvaQogICAgdHhuYXMgQWNjb3VudHMKICAgIHR4bmEgQXBwbGljYXRpb25BcmdzIDIKICAgIGJ0b2kKICAgIC8vIHNtYXJ0X2NvbnRyYWN0cy9haV9yZXB1dGF0aW9uX2NvbnRyYWN0L2NvbnRyYWN0LmFsZ28udHM6MzgKICAgIC8vIHVwZGF0ZVJlcHV0YXRpb24oc3ViamVjdEFkZHI6IEFjY291bnQsIHNjb3JlOiB1aW50NjQpOiB2b2lkIHsKICAgIGNhbGxzdWIgdXBkYXRlUmVwdXRhdGlvbgogICAgaW50Y18xIC8vIDEKICAgIHJldHVybgoKbWFpbl9jcmVhdGVBcHBsaWNhdGlvbl9yb3V0ZUAzOgogICAgLy8gc21hcnRfY29udHJhY3RzL2FpX3JlcHV0YXRpb25fY29udHJhY3QvY29udHJhY3QuYWxnby50czoyNgogICAgLy8gY3JlYXRlQXBwbGljYXRpb24oKTogdm9pZCB7CiAgICB0eG4gT25Db21wbGV0aW9uCiAgICAhCiAgICBhc3NlcnQgLy8gT25Db21wbGV0aW9uIGlzIG5vdCBOb09wCiAgICB0eG4gQXBwbGljYXRpb25JRAogICAgIQogICAgYXNzZXJ0IC8vIGNhbiBvbmx5IGNhbGwgd2hlbiBjcmVhdGluZwogICAgY2FsbHN1YiBjcmVhdGVBcHBsaWNhdGlvbgogICAgaW50Y18xIC8vIDEKICAgIHJldHVybgoKCi8vIGJ5dGVDb2RlIGFuZCBjbGVhciBhcmUgZW5jb2RlZCBpbiIuLi4=",
    "clear": "I3ByYWdtYSB2ZXJzaW9uIDEwCiNwcmFnbWEgdHlwZXRyYWNrIGZhbHNlCgovLyBAYWxnb3JhbmRmb3VuZGF0aW9uL2FsZ29yYW5kLXR5cGVzY3JpcHQvYmFzZS1jb250cmFjdC5kLnRzOjpCYXNlQ29udHJhY3QuY2xlYXJTdGF0ZVByb2dyYW0oKSAtPiB1aW50NjQ6Cm1haW46CiAgICBwdXNoaW50IDEgLy8gMQogICAgcmV0dXJuCg=="
  },
  "byteCode": {
    "approval": "CiACAAEmAwVhZG1pbg11cGRhdGVDb3VudGVyCnJlcHV0YXRpb24xG0EAI4IEBLhEezYEXmfGrwTXQF2/BCSHwyw2GgCOBAA8ACYAEAACIkMxGYEFEkQxGESIAG0jQzEZFEQxGESIAFwWgAQVH3x1TFCwI0MxGRREMRhENhoBF8AcNhoCF4gAFyNDMRkURDEYFESIAAIjQygxAGcpImeJigIAMQAiKGVEEkSAB3N1YmplY3SL/mcqi/9nIillRCMIKUxniSIqZUSJMQAiKGVEEkSJ",
    "clear": "CoEBQw=="
  },
  "compilerInfo": { "compiler": "puya", "compilerVersion": { "major": 4, "minor": 7, "patch": 0 } },
  "events": [],
  "templateVariables": {}
} as any;

// Export a minimal factory type. In a full workflow this file would be generated by algokit.
// export type AIReputationContractFactory = _AppFactory; // (removed - class below provides factory)

// Minimal placeholder AppClient so frontend/deployer code can call send methods
export class AIReputationContractClient {
  constructor(params: any) {
    // stub
  }

  send: any = {
    getReputation: async () => ({ return: ["", 0n], transaction: { txID: () => "" } }),
    updateReputation: async (_: any) => ({ transaction: { txID: () => "" } }),
  };
}

// Minimal AppFactory-compatible shim so getTypedAppFactory accepts this artifact.
// getTypedAppFactory expects a constructor or object with deploy/getAppClientById methods.
/**
 * Minimal factory compatible with AlgoKit's AppFactory expectations.
 * This mirrors the generated factory pattern used by EventContractClient.
 */
export class AIReputationContractFactory {
  public readonly appFactory: _AppFactory

  constructor(params: Omit<any, 'appSpec'>) {
    // create an underlying AppFactory instance using the provided algorand client
    this.appFactory = new _AppFactory({ ...params, appSpec: APP_SPEC })
  }

  public get appName() {
    return this.appFactory.appName
  }

  public get appSpec() {
    return APP_SPEC
  }

  public get algorand(): AlgorandClient {
    return this.appFactory.algorand as AlgorandClient
  }

  public getAppClientById(params: any) {
    return new AIReputationContractClient(this.appFactory.getAppClientById(params))
  }

  public async getAppClientByCreatorAndName(params: any) {
    return new AIReputationContractClient(await this.appFactory.getAppClientByCreatorAndName(params))
  }

  public async deploy(params?: any) {
    const result = await this.appFactory.deploy(params)
    return { result: result.result, appClient: new AIReputationContractClient(result.appClient) }
  }
}

// Default export also provided for compatibility
export default AIReputationContractFactory;
