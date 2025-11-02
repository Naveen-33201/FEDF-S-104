import React from "react";

export default function Footer() {
  return (
    <footer className="mt-12 bg-gray-50 py-8 text-center text-gray-600 text-sm">
      © {new Date().getFullYear()} ArtGallery — Demo Frontend
    </footer>
  );
}
