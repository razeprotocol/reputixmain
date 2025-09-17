// Frontend integration code for your CreateEvent.tsx

import {
configureMultiEventClient,
createMultiEvent,
getMultiEventDetails
} from '../../../reputix-contracts/smart_contracts/multi_event_contract/frontend-client';

// Replace your old contract configuration with this:
const MULTI_EVENT_CONTRACT_APP_ID = 745917910; // Your deployed contract

// In your component, replace configureEventClient with:
configureMultiEventClient(algorandClient, MULTI_EVENT_CONTRACT_APP_ID);

// Replace your createEvent call with:
const handleCreateEvent = async () => {
try {
const result = await createMultiEvent(
eventName,
eventDate,
eventLocation,
eventCapacity
);

    console.log('Event created successfully!', result);
    // Success handling...

} catch (error) {
console.error('Error creating event:', error);
// Error handling...
}
};

// Optional: Get event details
const getEventInfo = async () => {
try {
const details = await getMultiEventDetails();
console.log('Event details:', details);
// Shows: eventId, eventName, totalEvents, etc.
} catch (error) {
console.error('Error fetching event details:', error);
}
};
