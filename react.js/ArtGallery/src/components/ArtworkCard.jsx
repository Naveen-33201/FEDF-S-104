import React from "react";

export default function ArtworkCard({ art, onOpen }) {
  const currency = (n) => `$${n.toLocaleString()}`;

  return (
    <div className="border rounded overflow-hidden shadow-sm hover:shadow-md bg-white">
      <img src={art.image} alt={art.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{art.title}</h3>
        <p className="text-sm text-gray-600">{art.artist} • {art.year}</p>
        <p className="mt-2 text-sm">{art.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm font-medium">{currency(art.price)}</div>
          <button onClick={onOpen} className="px-3 py-1 border rounded text-sm">
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
