import React, { useState } from "react";
import { ARTWORKS } from "../data/artworks";
import ArtworkCard from "../components/ArtworkCard";

export default function Gallery({ onOpenArtwork }) {
  const [query, setQuery] = useState("");

  const filtered = ARTWORKS.filter((a) =>
    `${a.title} ${a.artist}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-4">Gallery</h2>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search artworks..."
        className="border p-2 rounded w-full mb-6"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((art) => (
          <ArtworkCard key={art.id} art={art} onOpen={() => onOpenArtwork(art)} />
        ))}
      </div>
    </div>
  );
}
