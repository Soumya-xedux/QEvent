"use client";
import { useEffect, useState } from "react";

export default function EventDetails({ params }) {
  const { eventId } = params;
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`https://qevent-backend.labs.crio.do/events/${eventId}`)
      .then(res => res.json())
      .then(data => setEvent(data));
  }, [eventId]);

  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <h1>{event.name}</h1>
      <p>{event.location}</p>
    </div>
  );
}