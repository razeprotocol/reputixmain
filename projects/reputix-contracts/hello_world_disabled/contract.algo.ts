import { Contract, Txn, GlobalState, LocalState, Account, assert } from "@algorandfoundation/algorand-typescript";

/**
 * EventCheckIn Smart Contract
 *
 * This contract manages the on-chain proof-of-participation for a single event.
 *
 * Workflow:
 * 1. Organizer deploys the contract, providing the Asset ID of the event's NFT badge.
 * 2. Participant opts into the contract.
 * 3. At the event, the participant calls the checkIn method.
 * 4. The contract verifies the participant owns the badge NFT and marks them as "checked in".
 * 5. After the event, the organizer can delete the application to recover their minimum balance.
 */
export class EventCheckIn extends Contract {
  /**
   * The wallet address of the event organizer. Only this address can delete the contract.
   * Stored in global state.
   */
  organizer = GlobalState<Account>();

  /**
   * The Asset ID for the NFT badge required to check into this event.
   * Stored in global state.
   */
  badgeAssetID = GlobalState<AssetID>();

  /**
   * A flag in each user's local state to track their check-in status.
   * 0 = not checked in, 1 = checked in.
   * This prevents a user from checking in multiple times.
   */
  isCheckedIn = LocalState<number>();

  /**
   * Initializes the contract and sets the global state variables.
   * This method is called only once, during the application creation transaction.
   *
   * @param badgeAssetID The Asset ID of the NFT badge for this event.
   */
  createApplication(badgeAssetID: AssetID): void {
    this.organizer.value = Txn.sender;
    this.badgeAssetID.value = badgeAssetID;
  }

  /**
   * Allows a participant to check into the event.
   *
   * This method performs two critical security checks:
   * 1. It verifies that the caller (participant) holds the required NFT badge.
   * 2. It ensures the participant has not already checked in.
   *
   * The participant must opt into the contract before calling this method.
   */
  checkIn(): void {
    // SECURITY CHECK 1: Verify the sender hasn't already checked in.
    // The .get() method returns 0 if the local state value has not been set yet.
    assert(this.isCheckedIn.get(Txn.sender) === 0, "User has already checked in");

    // SECURITY CHECK 2: Verify the sender owns at least 1 of the required badge NFTs.
    const participantBadgeHolding = App.state.getAssetHolding(Txn.sender, this.badgeAssetID.value);
    assert(participantBadgeHolding.assetBalance > 0, "Participant does not own the required badge NFT");

    // If both checks pass, update the local state to mark them as checked in.
    this.isCheckedIn.set(Txn.sender, 1);
  }

  /**
   * Allows the organizer to delete the application.
   * This is useful for cleaning up after an event and recovering the minimum balance
   * locked by the application on the creator's account.
   */
  deleteApplication(): void {
    // SECURITY CHECK: Ensure only the original organizer can delete the contract.
    assert(Txn.sender === this.organizer.value, "Only the organizer can delete this application");
  }
}
