import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import UpgradeModal from "../components/UpgradeModal.jsx";

export default function Profile() {
  const { user } = useAuth();
  const [showUpgrade, setShowUpgrade] = useState(false);

  if (!user) return null;

  return (
    <div className="container">
      <span className="eyebrow">Personal login</span>
      <h1>My Profile</h1>

      <div className="card mt-40" style={{ maxWidth: 420 }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p>
          <strong>Plan:</strong>{" "}
          {user.isPremium ? <span className="premium-badge">Premium</span> : "Free"}
        </p>
        {!user.isPremium && (
          <button className="btn btn-brass mt-24" onClick={() => setShowUpgrade(true)}>
            Unlock premium notes
          </button>
        )}
      </div>

      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
  );
}
