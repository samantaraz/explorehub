import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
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



  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, email, password })
    });

    const data = await response.json();

    if (data.error) {
      setError(data.error);
    } else {
      navigate("/login");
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
        <h2 style={{ marginBottom: "20px" }}>Register</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

    <form onSubmit={handleRegister}>
    <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={e => setFirstName(e.target.value)}
        style={inputStyle}
    />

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
        background: "#2ecc71"
        }}
        onMouseEnter={e => (e.currentTarget.style.background = "#24b862")}
        onMouseLeave={e => (e.currentTarget.style.background = "#2ecc71")}
    >
        Register
    </button>
    </form>


        <p style={{ marginTop: "15px", color: "#bbb" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#4a90e2", fontWeight: "bold" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
