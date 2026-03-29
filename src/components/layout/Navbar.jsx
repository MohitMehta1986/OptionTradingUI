import "./Navbar.css";
import { useMarketStore } from "../../store/useMarketStore";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function Navbar() {
  const nifty = useMarketStore((state) => state.prices["NIFTY"]);
  const prev = useMarketStore((state) => state.prevPrices["NIFTY"]);
  const isConnected = useMarketStore((state) => state.isConnected);
 const [theme, setTheme] = useState("light");
  const hasBoth = nifty !== undefined && prev !== undefined;

  const change = hasBoth ? nifty - prev : 0;
  const percent = hasBoth && prev !== 0 ? (change / prev) * 100 : 0;

  const isUp = hasBoth ? change >= 0 : null;
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);
  return (
    <div className="navbar">
      <div className="header">
        <div className="logo">Trading Bridge</div>

<div className="niftyBox">
  <div className="niftyLeft">
    <span className="niftyLabel">NIFTY</span>
  </div>

  <div className="niftyRight">
    <span className={`niftyPrice ${isUp ? "up" : "down"}`}>
      {nifty !== undefined && nifty !== null
        ? nifty.toFixed(2)
        : "--"}
    </span>

    {hasBoth && (
      <span className={isUp ? "priceUp" : "priceDown"}>
        {isUp ? "+" : ""}
        {change.toFixed(2)} ({percent.toFixed(2)}%)
      </span>
    )}
  </div>
</div>
      </div>

    <div className="theme-toggle">
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? <Moon className="theme-toggle" /> : <Sun className="theme-toggle"/>}
    </button>
    </div>
    </div>
  );
}