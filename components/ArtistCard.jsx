"use client";
import { useRouter } from "next/navigation";

const ArtistCard = ({ artistData }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/events?artist=${artistData.name}`);
  };

  return (
    <div className="group w-full sm:w-[300px] bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-6">

      {/* Image */}
      <div className="flex justify-center">
        <img
          className="w-24 h-24 rounded-full object-cover shadow-md border-4 border-white group-hover:scale-105 transition"
          src={artistData.image}
          alt={`${artistData.name}`}
        />
      </div>

      {/* Content */}
      <div className="text-center mt-4 space-y-2">
        <p className="text-sm text-gray-500">{artistData.location}</p>

        <h2 className="text-xl font-semibold text-gray-800">
          {artistData.name}
        </h2>

        <p className="text-sm text-gray-600 line-clamp-2">
          {artistData.description}
        </p>
      </div>

      {/* Button */}
      <div className="mt-5 flex justify-center">
        <button
          onClick={handleClick}
          className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-teal-600 text-white text-sm font-medium shadow-md hover:shadow-lg hover:opacity-90 transition"
        >
          View Events →
        </button>
      </div>
    </div>
  );
};

export default ArtistCard;