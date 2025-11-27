import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaHeart,
  FaSignInAlt,
  FaUserPlus,
  FaUserCircle,
  FaSignOutAlt
} from "react-icons/fa";

export default function Navbar() {
  const navigate = useNavigate();
  const firstName = localStorage.getItem("firstName");
  const isLoggedIn = !!localStorage.getItem("token");

  const [menuOpen, setMenuOpen] = useState(false);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("firstName");
    setMenuOpen(false);
    navigate("/login");
  }

  const iconSize = 16;

  const buttonStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid white",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.2s ease"
  };

  return (
    <div
      style={{
        width: "100%",
        background: "#000",
        padding: "15px 0",
        marginBottom: "30px"
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "white"
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link
            to="/"
            style={{
              color: "white",
              fontSize: "24px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            ExploreHub
          </Link>

          {/* Home Button */}
          <Link
            to="/"
            style={{
              ...buttonStyle,
              border: "1px solid #555",
              background: "#111",
              color: "white"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#222")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
          >
            <FaHome size={iconSize} />
            Home
          </Link>



        </div>
        

        {/* RIGHT SIDE */}
        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
          
          {/* Favourites */}
          <Link
            to="/favourites"
            style={{
              ...buttonStyle,
              border: "1px solid #e6007e",
              color: "#e6007e",
              background: "#1a1a1a"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#2a0020")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1a1a")}
          >
            <FaHeart size={iconSize} />
            Favourites
          </Link>

          {!isLoggedIn ? (
            <>
              {/* Login */}
              <Link
                to="/login"
                style={{
                  ...buttonStyle,
                  border: "1px solid #4a90e2",
                  color: "#4a90e2",
                  background: "#1a1a1a"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#102b40")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1a1a")}
              >
                <FaSignInAlt size={iconSize} />
                Login
              </Link>

              {/* Register */}
              <Link
                to="/register"
                style={{
                  ...buttonStyle,
                  border: "1px solid #2ecc71",
                  color: "#2ecc71",
                  background: "#1a1a1a"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#0f3d27")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1a1a")}
              >
                <FaUserPlus size={iconSize} />
                Register
              </Link>
            </>
          ) : (
            <>
              {/* PROFILE BUTTON WITH DROPDOWN */}
              <div style={{ position: "relative" }}>
                <div
                  onClick={() => setMenuOpen(!menuOpen)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    border: "1px solid #444",
                    background: "#1a1a1a",
                    color: "white",
                    fontWeight: "bold"
                  }}
                >
                  <FaUserCircle size={18} />
                  {firstName}
                </div>

                {menuOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "45px",
                      right: "0",
                      background: "#111",
                      border: "1px solid #333",
                      borderRadius: "8px",
                      padding: "10px",
                      width: "150px",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
                      zIndex: 10
                    }}
                  >
                    <div
                      style={{
                        padding: "8px",
                        cursor: "pointer",
                        color: "#eee",
                        borderRadius: "6px"
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#222")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      Profile
                    </div>

                    <div
                      style={{
                        padding: "8px",
                        cursor: "pointer",
                        color: "#ff4d4d",
                        marginTop: "5px",
                        borderRadius: "6px"
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#330000")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      onClick={logout}
                    >
                      <FaSignOutAlt size={14} /> Logout
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
