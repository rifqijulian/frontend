import { useState } from "react";
import "./login.css";

export default function Login({
  goToOnboarding,
  goToRegister
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Email dan password harus diisi!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Email atau password salah!");
      }

      // Save token and user info to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect to onboarding
      goToOnboarding();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="login-page">

      {/* LEFT SIDE */}

      <div className="login-left">

        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>

        <div className="overlay"></div>

        {/* Floating Mood Shapes */}

        <div className="mood-cloud"></div>
        <div className="mood-circle"></div>
        <div className="mood-drop"></div>

        {/* HERO */}

        <div className="hero-content">

          <div className="music-logo">

            <div className="note-body"></div>

            <div className="note-head"></div>

          </div>

          <h1>
            Vibestune
          </h1>

          <p>
            simpan mood,
            kenang cerita,
            temukan soundtrack-nya.
          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="login-right">

        <div className="login-card">

          <h2>
            welcome home
          </h2>

          <p className="subtitle">
            every feeling deserves
            its own soundtrack
          </p>

          {error && <div className="error-banner" style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", padding: "10px", borderRadius: "8px", margin: "10px 0", fontSize: "0.85rem", textAlign: "center", width: "100%" }}>{error}</div>}

          <input
            type="email"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />

          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          <button
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "signing in..." : "sign in"}
          </button>

          <div className="divider">
            or
          </div>

          <button className="spotify-btn">
            connect spotify
          </button>

          <div className="register-link">

            <span>
              don't have an account?
            </span>

            <button
              onClick={goToRegister}
              disabled={loading}
            >
              create account
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}