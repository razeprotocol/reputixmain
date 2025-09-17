import { Contract, Txn, GlobalState, Account, assert, uint64 } from "@algorandfoundation/algorand-typescript";

/**
 * A smart contract for creating and managing a single event on Algorand.
 * An organizer deploys the contract, setting a creation fee.
 * The organizer can then call the createEvent method to store the event details on-chain.
 */
export class EventContract extends Contract {
  /** The address of the event organizer, set at deployment. */
  organizer = GlobalState<Account>();

  /** The fee required to create an event, in microAlgos (1 ALGO = 1,000,000 microAlgos). */
  creationFee = GlobalState<uint64>();

  /** The name of the event. An empty string indicates no event has been created yet. */
  eventName = GlobalState<string>();

  /** The date and time of the event, stored as a Unix timestamp. */
  eventDate = GlobalState<uint64>();

  /** The physical or virtual location of the event. */
  eventLocation = GlobalState<string>();

  /** The total number of tickets or spots available for the event. */
  eventCapacity = GlobalState<uint64>();

  /**
   * Method called only when the contract is first created.
   * It sets the contract's organizer and the required creation fee.
   *
   * @param fee The fee in microAlgos required to create an event.
   */
  createApplication(fee: uint64): void {
    this.organizer.value = Txn.sender;
    this.creationFee.value = fee;
    this.eventName.value = ""; // Explicitly set to empty to show no event exists yet
  }

  /**
   * Allows the organizer to create the event by providing its details.
   * Note: In a production version, this would also verify payment transactions.
   *
   * @param name The name of the event.
   * @param date The date of the event as a Unix timestamp.
   * @param location The location of the event (e.g., "Online" or a physical address).
   * @param capacity The total capacity of the event.
   */
  createEvent(name: string, date: uint64, location: string, capacity: uint64): void {
    // === VERIFICATION ===
    // 1. Verify that an event has not already been created in this contract.
    assert(this.eventName.value === "", "An event has already been created for this contract");

    // 2. Verify that the person calling this method is the designated organizer.
    assert(Txn.sender === this.organizer.value, "Only the organizer can create an event");

    // === STATE UPDATE ===
    // If all checks pass, save the event details to the contract's global state.
    this.eventName.value = name;
    this.eventDate.value = date;
    this.eventLocation.value = location;
    this.eventCapacity.value = capacity;
  }

  /**
   * A read-only method to get all event details at once.
   * @returns A tuple containing the event name, date, location, and capacity.
   */
  getEventDetails(): [string, uint64, string, uint64] {
    return [this.eventName.value, this.eventDate.value, this.eventLocation.value, this.eventCapacity.value];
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
