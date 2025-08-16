import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import LandingPage from "./pages/hero";
import IntervalGame from "./pages/games/interval";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/games/interval" element={<IntervalGame />} />
      <Route
        path="/games"
        element={<Navigate to="/games/interval" replace />}
      />
    </Routes>
  );
}

export default App;
