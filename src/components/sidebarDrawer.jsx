import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/sidebardrawar.css";



function SidebarDrawer() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Placeholder handlers for new features (no logic change, just demo)
  const showComingSoon = (feature) => {
    alert(`${feature} - Coming soon!`);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="drawer-trigger"
      >
        ☰
      </button>

      {open && (
        <>
          <div
            className="drawer-overlay"
            onClick={() => setOpen(false)}
          />

          <div className="drawer">
            <div className="drawer-header">
              <h3>👤 {localStorage.getItem("username")}</h3>
              <button
                className="drawer-close"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>

            <hr />

            <div className="drawer-nav">
              {/* Original Feed button */}
              <button
                className="drawer-item primary"
                onClick={() => {
                  navigate("/feed");
                  setOpen(false);
                }}
              >
                🏠 Feed
              </button>

              {/* New features */}
              <button
                className="drawer-item"
                onClick={() => showComingSoon("Favorites")}
              >
                ⭐ Favorites
              </button>

              <button
                className="drawer-item"
                onClick={() => showComingSoon("Notifications")}
              >
                🔔 Notifications
              </button>

              <button
                className="drawer-item"
                onClick={() => showComingSoon("Design Time Manager")}
              >
                ⏱️ Design Time Manager
              </button>

              <button
                className="drawer-item"
                onClick={() => showComingSoon("Blocked")}
              >
                🚫 Blocked
              </button>

              <button
                className="drawer-item"
                onClick={() => showComingSoon("Muted")}
              >
                🔇 Muted
              </button>

              <hr />

              <button
                className="drawer-item"
                onClick={() => showComingSoon("Settings & Privacy Policy")}
              >
                ⚙️ Settings & Privacy
              </button>

              <button
                className="drawer-item"
                onClick={() => showComingSoon("About Us")}
              >
                ℹ️ About Us
              </button>

              <hr />

              {/* Original Logout button */}
              <button
                className="drawer-item logout"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default SidebarDrawer;