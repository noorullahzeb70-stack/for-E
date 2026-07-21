import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import MarginRail from "./components/MarginRail.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Education from "./pages/Education.jsx";
import ETech from "./pages/ETech.jsx";
import EmanAI from "./pages/EmanAI.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Notes from "./pages/Notes.jsx";
import Profile from "./pages/Profile.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <MarginRail />
      <div className="main-column">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/e-tech" element={<ETech />} />
          <Route path="/eman-ai" element={<EmanAI />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/notes"
            element={
              <ProtectedRoute>
                <Notes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}
