"use client";

import Tag from "./Tag";
import Link from "next/link";

const EventCard = ({ eventData }) => {
  return (
    <div className="group w-full sm:w-[320px] bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">

      <Link href={`/events/${eventData.id}`}>

        {/* Image */}
        <div className="overflow-hidden h-48">
          <img
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
            src={eventData.image}
            alt={eventData.name}
          />
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {eventData.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Date */}
          <p className="text-xs text-gray-500">
            {new Date(eventData.date).toDateString()} • {eventData.time}
          </p>

          {/* Location */}
          <p className="text-sm text-gray-600">{eventData.location}</p>

          {/* Title */}
          <h2 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
            {eventData.name}
          </h2>

          {/* Bottom Row */}
          <div className="flex justify-between items-center pt-2 border-t">
            <h3 className="text-sm text-gray-700">
              {eventData.artist}
            </h3>

            <span className="text-sm font-semibold text-green-600">
              {eventData.price > 0
                ? `₹${eventData.price.toLocaleString()}`
                : "FREE"}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default EventCard;