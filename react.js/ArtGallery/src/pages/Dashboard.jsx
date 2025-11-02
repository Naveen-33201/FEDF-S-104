import React from "react";

export default function Dashboard({ role }) {
  const dashboards = {
    admin: "Manage users, roles, and gallery settings.",
    artist: "Upload and manage your artworks, track sales, and interact with buyers.",
    curator: "Organize exhibitions, write insights, and manage gallery layout.",
    visitor: "Explore artworks, take virtual tours, and make purchases.",
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-4 capitalize">{role} Dashboard</h2>
      <p className="text-gray-700">{dashboards[role]}</p>
    </div>
  );
}
