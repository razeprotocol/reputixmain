import React from "react";
import EventHero from "../../components/event/EventHero";
import EventDetailCard from "../../components/event/EventDetailCard";
import Progress from "@/components/event/Progress";

const page = () => {
  return (
    <main className="min-h-screen bg-gray-50 relative pb-24">
      <EventHero img="https://images.pexels.com/photos/12284725/pexels-photo-12284725.jpeg" />
      <EventDetailCard />
    </main>
  );
};

export default page;
