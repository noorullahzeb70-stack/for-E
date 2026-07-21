import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        EMAN <small>— learn, build, grow</small>
      </NavLink>

      <ul className="nav-links">
        <li><NavLink to="/education">Education</NavLink></li>
        <li><NavLink to="/e-tech">E-Tech</NavLink></li>
        <li><NavLink to="/eman-ai">Eman AI</NavLink></li>
        {user && <li><NavLink to="/notes">My Notes</NavLink></li>}
      </ul>

      <div className="nav-actions">
        {user ? (
          <>
            <NavLink to="/profile" className="btn btn-ghost">{user.name.split(" ")[0]}</NavLink>
            <button
              className="btn btn-ghost"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn btn-ghost">Sign in</NavLink>
            <NavLink to="/signup" className="btn btn-primary">Get started</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
