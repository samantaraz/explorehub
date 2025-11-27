import { useNavigate } from "react-router-dom";

function formatName(str) {
  return str
    .split(" ")
    .map(word => {
      if (word.length <= 2) {
        return word.toUpperCase();  
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

export default function VideoCard({ video }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/video/${video.id}`)}
      style={{
        cursor: "pointer",
        borderRadius: "10px",
        overflow: "hidden",
        background: "#111",
        color: "white",
        transition: "transform 0.2s",
        width: "100%"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
    >
      <img
        src={video.thumbnail}
        alt={video.title}
        style={{
          width: "100%",
          height: "160px",
          objectFit: "cover"
        }}
      />

      <div style={{ padding: "10px" }}>
        <h4 style={{ margin: 0, fontSize: "1rem" }}>
          {formatName(video.title)}
        </h4>

        <p style={{ margin: 0, color: "#aaa" }}>
          {formatName(video.category)}
        </p>
      </div>
    </div>
  );
}
