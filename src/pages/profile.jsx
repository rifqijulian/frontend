import { useEffect, useState } from "react";
import "./profile.css";
import Sidebar from "../components/Sidebar";

export default function Profile({
  goToDashboard,
  goToMusic,
  goToMaps,
  goToInsight,
  goToSettings
}) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    total_memori: 0,
    mood_paling_sering: [],
    lagu_paling_didengar: null
  });

  useEffect(() => {
    // 1. Get user details from localStorage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // 2. Fetch stats from API
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://localhost:5000/api/stats?range=semua", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then((res) => res.json())
        .then((resData) => {
          if (resData.success && resData.data) {
            setStats(resData.data);
          }
        })
        .catch((err) => console.error("Gagal memuat statistik profil:", err));
    }
  }, []);

  const displayUsername = user ? user.username : "Pengguna";
  const displayEmail = user ? user.email : "Belum Login";
  const initials = displayUsername.slice(0, 2).toUpperCase();

  const favoriteMood = stats.mood_paling_sering && stats.mood_paling_sering.length > 0
    ? stats.mood_paling_sering[0].mood
    : "Belum Ada";

  const favoriteSong = stats.lagu_paling_didengar && stats.lagu_paling_didengar.judul_lagu
    ? stats.lagu_paling_didengar.judul_lagu
    : "Belum Ada";

  return (

    <div className="dashboard-layout">

      <Sidebar
        activePage="profile"

        goToDashboard={goToDashboard}
        goToMusic={goToMusic}
        goToMaps={goToMaps}
        goToInsight={goToInsight}
        goToSettings={goToSettings}
      />

      <div className="dashboard-content">

        <h1>
          Profil Saya
        </h1>

        <div className="profile-card">

          <div className="profile-left">

            <div className="profile-photo">
              {initials}
            </div>

          </div>

          <div className="profile-right">

            <h2>
              {displayUsername}
            </h2>

            <p>
              {displayEmail}
            </p>

            <div className="profile-info">

              <div className="info-box">
                ☁ Mood Favorit
                <strong>{favoriteMood}</strong>
              </div>

              <div className="info-box">
                🎵 Lagu Favorit
                <strong>{favoriteSong}</strong>
              </div>

              <div className="info-box">
                📍 Total Memori
                <strong>{stats.total_memori}</strong>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}