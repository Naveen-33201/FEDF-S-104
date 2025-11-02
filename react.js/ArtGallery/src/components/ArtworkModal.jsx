import React from "react";

export default function ArtworkModal({ art, onClose }) {
  if (!art) return null;
  const currency = (n) => `$${n.toLocaleString()}`;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-lg w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
        >
          ✕
        </button>
        <img src={art.image} alt={art.title} className="rounded mb-4" />
        <h2 className="text-2xl font-bold mb-2">{art.title}</h2>
        <p className="text-sm text-gray-700 mb-2">
          {art.artist} — {art.year}
        </p>
        <p className="text-gray-600 mb-3">{art.description}</p>
        <p className="text-sm italic mb-3">{art.culturalHistory}</p>
        <p className="font-semibold">{currency(art.price)}</p>
      </div>
    </div>
  );
}
