import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";
import SOSPage from "./pages/SOSPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/sos" element={<SOSPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
