"use client";
import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";
import { useSearchParams } from "next/navigation";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const searchParams = useSearchParams();
  const artist = searchParams.get("artist");
  const tag = searchParams.get("tag");

  useEffect(() => {
    fetch("https://qevent-backend.labs.crio.do/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  // const filteredEvents = artist
  //   ? events.filter(e => e.artist === artist)
  //   : events;
  const filteredEvents = events.filter((event) => {
    if (artist) return event.artist === artist;
    if (tag) return event.tags.includes(tag);
    return true;
  });

  return (
    <div className="grid grid-cols-3 gap-4 p-4">

      {filteredEvents ? filteredEvents.map((event) => (
        <EventCard eventData={event} />
      )) : <p>No events found.</p>  }
    </div>
  );
}
