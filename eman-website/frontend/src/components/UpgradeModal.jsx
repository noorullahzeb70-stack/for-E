import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api";

export default function UpgradeModal({ onClose }) {
  const { token, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleDemoUnlock() {
    setLoading(true);
    try {
      await api.upgradeDemo(token);
      await refreshUser();
      onClose();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <span className="eyebrow">Premium notes</span>
        <h2>Unlock your full notes</h2>
        <p className="muted">
          Premium notes stay private and locked until upgrade. Payment isn't connected yet —
          this button just previews what unlocking will feel like.
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button className="btn btn-brass" onClick={handleDemoUnlock} disabled={loading}>
            {loading ? "Unlocking…" : "Preview unlock (demo)"}
          </button>
          <button className="btn btn-ghost" onClick={onClose}>Not now</button>
        </div>
      </div>
    </div>
  );
}
