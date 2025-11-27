import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

    const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "16px",
    borderRadius: "8px",
    border: "1px solid #333",
    background: "#1c1c1c",
    color: "white",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    boxSizing: "border-box"
  };



  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.error) {
      setError(data.error);
    } else {
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.email);
      localStorage.setItem("firstName", data.firstName);
      navigate("/");
    }
  }

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "380px",
          background: "#111",
          padding: "30px",
          borderRadius: "12px",
          color: "white",
          boxShadow: "0 0 15px rgba(0,0,0,0.3)"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

<form onSubmit={handleLogin}>
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={e => setEmail(e.target.value)}
    style={inputStyle}
  />

  <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={e => setPassword(e.target.value)}
    style={inputStyle}
  />

  <button
    style={{
      ...buttonStyle,
      background: "#4a90e2"
    }}
    onMouseEnter={e => (e.currentTarget.style.background = "#317ac8")}
    onMouseLeave={e => (e.currentTarget.style.background = "#4a90e2")}
  >
    Login
  </button>
</form>


        <p style={{ marginTop: "15px", color: "#bbb" }}>
          Don’t have an account?{" "}
          <Link to="/register" style={{ color: "#2ecc71", fontWeight: "bold" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
