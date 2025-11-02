import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto py-12">
      <h1 className="text-4xl font-bold mb-4">Welcome to the Virtual Art Gallery</h1>
      <p className="text-lg text-gray-700 mb-8">
        Explore artworks, learn cultural histories, join virtual tours, and support artists.
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        <Link to="/gallery" className="p-6 border rounded hover:shadow">
          <h3 className="font-semibold">Browse Gallery</h3>
          <p className="text-sm text-gray-600">
            View curated artworks, filter by style, and open detailed pages.
          </p>
        </Link>
        <Link to="/exhibitions" className="p-6 border rounded hover:shadow">
          <h3 className="font-semibold">Current Exhibitions</h3>
          <p className="text-sm text-gray-600">
            See ongoing and upcoming exhibitions organized by our curators.
          </p>
        </Link>
      </div>
    </div>
  );
}
