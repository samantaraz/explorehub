import { useState } from "react";
import VideoCard from "../components/VideoCard";

export default function Home() {
  const [regionVideos, setRegionVideos] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState(null);

  const regions = [
    { name: "Europe",        x: "55%", y: "20%" },
    { name: "Asia",          x: "75%", y: "30%" },
    { name: "Africa",        x: "55%", y: "45%" },
    { name: "North America", x: "25%", y: "35%" },
    { name: "South America", x: "32%", y: "55%" },
    { name: "Oceania",       x: "87.5%", y: "65%" }
  ];

  async function selectRegion(region) {
    setSelectedRegion(region);
    setRegionVideos([]);

    const res = await fetch(`http://localhost:3000/videos/region/${region}`);
    const data = await res.json();
    setRegionVideos(data);
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      
      {/* PAGE TITLE */}
      <h1 style={{ marginBottom: "20px", color: "black" }}>
        Explore the World
      </h1>

      <p style={{ marginBottom: "25px", color: "#444", fontSize: "16px" }}>
        Select a region on the map to discover short clips from around the world.
        </p>

      {/* WORLD MAP CONTAINER */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1200px",     
          margin: "0 auto 30px auto"
        }}
      >
        <img
          src="/world-map.png"
          alt="World Map"
          style={{
            width: "100%",
            borderRadius: "12px",
            border: "3px solid black",  
            boxShadow: "0 0 15px rgba(0,0,0,0.5)" 
          }}
        />

        {regions.map((r) => {
          const isSelected = selectedRegion === r.name;

          return (
            <button
              key={r.name}
              onClick={() => selectRegion(r.name)}
              style={{
                position: "absolute",
                left: r.x,
                top: r.y,
                transform: "translate(-50%, -50%)",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "0.2s ease",

                background: isSelected ? "#1a1a1a" : "#111",
                border: isSelected
                  ? "1px solid #f39c12"
                  : "1px solid #555",
                color: isSelected ? "#f39c12" : "white"
              }}
            >
              {r.name}
            </button>
          );
        })}
      </div>

      {/* SELECTED REGION TITLE */}
      {selectedRegion && (
        <h2 style={{ marginTop: "10px", color: "black" }}>
          Showing videos from {selectedRegion}
        </h2>
      )}

      {/* VIDEO GRID (3 per row) */}
      <div
        style={{
          marginTop: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}
      >
        {regionVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {selectedRegion && regionVideos.length === 0 && (
        <p style={{ marginTop: "20px", color: "#555" }}>Loading videos...</p>
      )}
    </div>
  );
}
