import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";

export default function VideoPage() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [isFav, setIsFav] = useState(false);

  const email = localStorage.getItem("email");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function load() {
      
      const res = await fetch(`http://localhost:3000/video/${id}`);
      const data = await res.json();
      setVideo(data);

     
      if (email) {
        const favRes = await fetch("http://localhost:3000/favourites", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const favData = await favRes.json();
        setIsFav(favData.includes(Number(id)));
      }
    }
    load();
  }, [id, email, token]);

  async function toggleFavourite() {
    if (!email) {
      alert("You must be logged in to favourite videos.");
      return;
    }

    const newState = !isFav;
    setIsFav(newState);

    await fetch("http://localhost:3000/favourite/toggle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        videoId: Number(id)
      })
    });
  }

  if (!video) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "0 auto",
        color: "white",
        background: "#1a1a1a",
        borderRadius: "12px",
        paddingBottom: "40px",
        boxShadow: "0 0 12px rgba(0,0,0,0.3)"
      }}
    >
      {/* Title + Favourite Icon */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}
      >
        <h1 style={{ margin: 0 }}>{video.title}</h1>

        <button
          onClick={toggleFavourite}
          style={{
            padding: "8px 14px",
            borderRadius: "8px",
            border: isFav ? "1px solid #e6007e" : "1px solid #555",
            background: isFav ? "#2a0020" : "#111",
            cursor: "pointer",
            transition: "0.2s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = isFav ? "#3a0030" : "#222")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = isFav ? "#2a0020" : "#111")
          }
        >
          <FaHeart size={18} color={isFav ? "#e6007e" : "#bbb"} />
        </button>
      </div>

      <video
        src={video.url}
        controls
        style={{
          width: "100%",
          maxHeight: "450px",
          borderRadius: "10px",
          background: "black",
          display: "block",
          marginBottom: "15px"
        }}
      />

      <p style={{ color: "#ccc" }}>{video.description}</p>
    </div>
  );
}
