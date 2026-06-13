import { useState } from "react";
import "./register.css";

export default function Register({
  goToLogin,
  goToOnboarding
}) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Semua kolom harus diisi!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Gagal membuat akun.");
      }

      setSuccess("Akun berhasil dibuat! Mengalihkan ke login...");
      setTimeout(() => {
        goToLogin();
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="register-page">

      <div className="register-card">

        <h1>
          Vibestune
        </h1>

        <p>
          mulai perjalanan musikmu hari ini
        </p>

        {error && <div className="error-banner" style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", padding: "10px", borderRadius: "8px", margin: "10px 0", fontSize: "0.85rem", textAlign: "center" }}>{error}</div>}
        {success && <div className="success-banner" style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#10b981", padding: "10px", borderRadius: "8px", margin: "10px 0", fontSize: "0.85rem", textAlign: "center" }}>{success}</div>}

        <input
          type="text"
          placeholder="nama lengkap"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
        />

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

        <input
          type="password"
          placeholder="konfirmasi password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading}
        />

        <button
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? "creating..." : "create account"}
        </button>

        <button
          className="back-btn"
          onClick={goToLogin}
          disabled={loading}
        >
          back to login
        </button>

      </div>

    </div>

  );
}