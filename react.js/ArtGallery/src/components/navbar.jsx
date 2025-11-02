import React from "react";
import { Link } from "react-router-dom";

export default function NavBar({ userRole, setUserRole }) {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex justify-between h-16 items-center">
        <div className="flex space-x-6">
          <Link to="/" className="text-xl font-bold">ArtGallery</Link>
          <Link to="/gallery" className="hover:underline">Gallery</Link>
          <Link to="/exhibitions" className="hover:underline">Exhibitions</Link>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={userRole}
            onChange={(e) => setUserRole(e.target.value)}
            className="border rounded p-1 text-sm"
          >
            <option value="visitor">Visitor</option>
            <option value="artist">Artist</option>
            <option value="curator">Curator</option>
            <option value="admin">Admin</option>
          </select>
          <Link to="/dashboard" className="px-3 py-1 bg-indigo-600 text-white rounded">
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
