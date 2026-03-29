import { Outlet, useLocation } from "react-router-dom";
import { useTrading } from "../../context/TradingContext";
import { useState, useRef, useEffect } from "react";
import Navbar from "./Navbar";
import "./Layout.css";
import TradingControlBar from "./TradingControlBar";
import QuickTradingPanel from "./QuickTradingPanel";
import UpdateTradePanel from "./UpdateTradePanel";

export default function Layout() {
  const location = useLocation();
  const hideShell = location.pathname === "/" || location.pathname === "/login";
  const { showQuickPanel, showUpdatePanel } = useTrading();

  const [dockWidth, setDockWidth] = useState(480);
  const isResizing = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing.current) return;

      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 250 && newWidth < 700) {
        setDockWidth(newWidth);
      }
    };

const stopResize = () => {
  isResizing.current = false;
  document.body.classList.remove("no-select");
};

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopResize);
    };
  }, []);
const handleMouseDown = (e) => {
  e.preventDefault();
  isResizing.current = true;
  document.body.classList.add("no-select");
};
  return (
    <div className={`layout ${hideShell ? "layout-login" : ""}`}>
      {!hideShell && <Navbar />}

      <div className={`grid-layout ${showQuickPanel || showUpdatePanel ? "dock-open" : ""} ${hideShell ? "grid-full" : ""}`}>

        <div className="main-area">
          <div className="tab-section">
            <Outlet />
          </div>

          {!hideShell && (
          <div className="control-section">
            <TradingControlBar />
          </div>) }
        </div>

        {(showQuickPanel || showUpdatePanel) && (
          <>
            <div
              className="resize-handle"
              onMouseDown={handleMouseDown}
            />

            <div className="right-dock" style={{ width: dockWidth }}>
              {showQuickPanel && <QuickTradingPanel />}
              {showUpdatePanel && <UpdateTradePanel />}
            </div>
          </>
        )}

      </div>
    </div>
  );
}