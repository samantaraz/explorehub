import { useEffect, useState } from "react";
import { getVideos } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function FavouritesPage() {
  const [videos, setVideos] = useState([]);
  const [favs, setFavs] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    async function load() {
      if (!token) {
        setFavs([]);
        return;
      }

      // Get favourite video IDs
      const res = await fetch("http://localhost:3000/favourites", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const favouriteIds = await res.json();
      setFavs(favouriteIds);

      // Get all videos
      const allVideos = await getVideos();

      // Filter by favourite IDs
      const favVideos = allVideos.filter(v => favouriteIds.includes(v.id));

      setVideos(favVideos);
    }

    load();
  }, [token]);

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>Your Favourites</h1>

      {videos.length === 0 ? (
        <p style={{ color: "#aaa" }}>No favourite videos yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px"
          }}
        >
          {videos.map(video => (
            <div
              key={video.id}
              onClick={() => navigate(`/video/${video.id}`)}
              style={{
                cursor: "pointer",
                borderRadius: "10px",
                overflow: "hidden",
                background: "#111",
                color: "white",
                transition: "0.2s",
              }}
              onMouseEnter={e =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseLeave={e =>
                (e.currentTarget.style.transform = "scale(1.0)")
              }
            >
              <img
                src={video.thumbnail}
                alt=""
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover"
                }}
              />
              <div style={{ padding: "10px" }}>
                <h4 style={{ margin: 0 }}>{video.title}</h4>
                <p style={{ margin: 0, color: "#aaa" }}>{video.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
