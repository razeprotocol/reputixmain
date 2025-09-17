import { Contract, Txn, GlobalState, Account, assert, uint64 } from "@algorandfoundation/algorand-typescript";

/**
 * AI Reputation Contract
 * - Deployer/admin sets initial parameters at creation
 * - Tracks reputations for subjects (by address) using a simple mapping via global state keys (limited)
 * - Provides methods to create the application, update a subject's reputation, and read reputation
 *
 * Note: This simplified example stores a single "featured" subject in global state.
 * Production systems should use boxes or more advanced indexing to store many entries.
 */
export class AIReputationContract extends Contract {
  /** Contract admin (deployer) */
  admin = GlobalState<Account>();

  /** Counter for updates */
  updateCounter = GlobalState<uint64>();

  /** Featured subject address (for demo) */
  subject = GlobalState<Account>();

  /** Reputation score for the featured subject */
  reputation = GlobalState<uint64>();

  /** Initialize the application */
  createApplication(): void {
    this.admin.value = Txn.sender;
    this.updateCounter.value = 0;
    // subject and reputation default to zero/empty
  }

  /**
   * Update the reputation for the featured subject.
   * Only the admin can set or update the featured subject and its reputation.
   * @param subjectAddr The subject address to set as featured
   * @param score The reputation score (uint64)
   */
  updateReputation(subjectAddr: Account, score: uint64): void {
    // Only admin can update reputations
    assert(Txn.sender === this.admin.value, "Only admin can update reputations");

    // Set featured subject and reputation
    this.subject.value = subjectAddr;
    this.reputation.value = score;

    // Increment update counter
    this.updateCounter.value = this.updateCounter.value + 1;
  }

  /** Get the featured subject address */
  // NOTE: returning an Account as an ABI return type is not supported by the
  // compiler. Frontends should read the stored `subject` value via a different
  // method (for example, a read function packaged by the generated client) or
  // query the application global state using the indexer. We omit a direct
  // ABI return for the subject to keep the contract compilable.

  /** Get the featured subject reputation score */
  getReputation(): uint64 {
    return this.reputation.value;
  }

  /** Delete application: only admin */
  deleteApplication(): void {
    assert(Txn.sender === this.admin.value, "Only admin can delete the application");
  }
}
