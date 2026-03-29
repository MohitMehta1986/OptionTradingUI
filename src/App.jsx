import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TradingProvider } from "./context/TradingContext";
import Layout from "./components/layout/Layout";
import TradingTest from "./pages/Dashboard/TradingTest";
import Dashboard from "./pages/Dashboard/Dashboard";
import useMarketSocket from "./hooks/useMarketSocket";
import Login from "./pages/Login/Login";
export default function App() {
  useMarketSocket();
  document.addEventListener("selectstart", (e) => {
  if (!e.target.closest("input, textarea")) {
    e.preventDefault();
  }
});
document.addEventListener("mousedown", (e) => {
  if (!e.target.closest("input, textarea")) {
    e.preventDefault();
  }
});
  return (
    <TradingProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TradingProvider>
  );
}