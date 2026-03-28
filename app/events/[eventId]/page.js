"use client";
import { useEffect, useState } from "react";

export default function EventDetails({ params }) {
  const { eventId } = params;
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`https://qevent-backend.labs.crio.do/events/${eventId}`)
      .then((res) => res.json())
      .then((data) => setEvent(data));
  }, [eventId]);

  if (!event) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <button
        onClick={() => history.back()}
        className="mb-4 text-sm text-blue-600 hover:underline"
      >
        ← Back
      </button>
      {/* Image */}
      <div className="w-full h-[350px] rounded-2xl overflow-hidden shadow-lg">
        <img
          src={event.image}
          alt={event.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="mt-6 space-y-4">
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800">{event.name}</h1>

        {/* Artist */}
        <p className="text-lg text-gray-600">
          By <span className="font-semibold">{event.artist}</span>
        </p>

        {/* Date & Time */}
        <p className="text-sm text-gray-500">
          {new Date(event.date).toDateString()} • {event.time}
        </p>

        {/* Location */}
        <p className="text-md text-gray-700">📍 {event.location}</p>

        {/* Price */}
        <p className="text-lg font-semibold text-green-600">
          {event.price > 0 ? `₹${event.price.toLocaleString()}` : "FREE ENTRY"}
        </p>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap">
          {event.tags?.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-600"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="pt-4 border-t">
          <h2 className="text-xl font-semibold mb-2">About Event</h2>
          <p className="text-gray-600 leading-relaxed">
            {event.description || "No description available."}
          </p>
        </div>
      </div>
    </div>
  );
}
