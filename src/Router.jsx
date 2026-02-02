import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import AuthPage from "./pages/Auth";
import HomePage from "./pages/homePage";
import NotFound from "./pages/NotFound";

function Routing() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/Auth" element={<AuthPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default Routing;
