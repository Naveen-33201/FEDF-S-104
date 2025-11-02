import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Exhibitions from "./pages/Exhibitions";
import Dashboard from "./pages/Dashboard";
import ArtworkModal from "./components/ArtworkModal";

function App() {
  const [userRole, setUserRole] = useState("visitor");
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar userRole={userRole} setUserRole={setUserRole} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/gallery"
            element={<Gallery onOpenArtwork={setSelectedArtwork} />}
          />
          <Route path="/exhibitions" element={<Exhibitions />} />
          <Route path="/dashboard" element={<Dashboard role={userRole} />} />
        </Routes>
        {selectedArtwork && (
          <ArtworkModal
            art={selectedArtwork}
            onClose={() => setSelectedArtwork(null)}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
