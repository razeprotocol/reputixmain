import { Contract, Txn, GlobalState, Account, assert, uint64, bytes } from "@algorandfoundation/algorand-typescript";

/**
 * A smart contract for creating and managing multiple events on Algorand.
 * Any user can create events. Each new event overwrites the previous one
 * (this is a simplified version - in production you'd use box storage for multiple events).
 */
export class MultiEventContract extends Contract {
  /** The address of the contract deployer */
  deployer = GlobalState<Account>();

  /** The fee required to create an event, in microAlgos */
  creationFee = GlobalState<uint64>();

  /** Counter for generating unique event IDs */
  eventCounter = GlobalState<uint64>();

  /** Total number of events created */
  totalEvents = GlobalState<uint64>();

  // Current event details
  currentEventId = GlobalState<uint64>();
  currentEventCreator = GlobalState<Account>();
  currentEventName = GlobalState<string>();
  currentEventDate = GlobalState<uint64>();
  currentEventLocation = GlobalState<string>();
  currentEventCapacity = GlobalState<uint64>();

  /**
   * Method called only when the contract is first created.
   * Sets the deployer and creation fee.
   *
   * @param fee The fee in microAlgos required to create an event.
   */
  createApplication(fee: uint64): void {
    this.deployer.value = Txn.sender;
    this.creationFee.value = fee;
    this.eventCounter.value = 0;
    this.totalEvents.value = 0;
    this.currentEventId.value = 0;
  }

  /**
   * Allows any user to create an event by providing details.
   * This overwrites the current event data (simplified version).
   *
   * @param name The name of the event.
   * @param date The date of the event as a Unix timestamp.
   * @param location The location of the event.
   * @param capacity The total capacity of the event.
   */
  createEvent(name: string, date: uint64, location: string, capacity: uint64): void {
    // Increment counter to get new event ID
    this.eventCounter.value = this.eventCounter.value + 1;
    const eventId = this.eventCounter.value;

    // Store current event data
    this.currentEventId.value = eventId;
    this.currentEventCreator.value = Txn.sender;
    this.currentEventName.value = name;
    this.currentEventDate.value = date;
    this.currentEventLocation.value = location;
    this.currentEventCapacity.value = capacity;

    // Increment total events counter
    this.totalEvents.value = this.totalEvents.value + 1;
  }

  /**
   * Get current event details.
   * @returns Event details tuple: [eventId, creator, name, date, location, capacity]
   */
  getCurrentEventDetails(): uint64 {
    return this.currentEventId.value;
  }

  /**
   * Get current event creator.
   */
  getCurrentEventCreator(): bytes {
    return this.currentEventCreator.value.bytes;
  }

  /**
   * Get current event name.
   */
  getCurrentEventName(): string {
    return this.currentEventName.value;
  }

  /**
   * Get current event date.
   */
  getCurrentEventDate(): uint64 {
    return this.currentEventDate.value;
  }

  /**
   * Get current event location.
   */
  getCurrentEventLocation(): string {
    return this.currentEventLocation.value;
  }

  /**
   * Get current event capacity.
   */
  getCurrentEventCapacity(): uint64 {
    return this.currentEventCapacity.value;
  }

  /**
   * Get just the event info (for compatibility with existing frontend).
   * @returns Event name
   */
  getEventDetails(): string {
    return this.currentEventName.value;
  }

  /**
   * Get the total number of events created.
   */
  getTotalEvents(): uint64 {
    return this.totalEvents.value;
  }

  /**
   * Get the current event counter (last event ID).
   */
  getEventCounter(): uint64 {
    return this.eventCounter.value;
  }

  /**
   * Update contract creation fee (only deployer can do this).
   * @param newFee The new creation fee.
   */
  updateCreationFee(newFee: uint64): void {
    assert(Txn.sender === this.deployer.value, "Only the deployer can update the creation fee");
    this.creationFee.value = newFee;
  }
}
