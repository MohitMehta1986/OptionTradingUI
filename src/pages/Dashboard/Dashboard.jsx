import { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import SymbolMapping from "../../components/tabs/SymbolMapping";
import OrderSummary from "../../components/tabs/OrderSummary";
import Positions from "../../components/tabs/Positions";
import Order from "../../components/tabs/orders/Order";
import OrderBook from "../../components/tabs/OrderBook";
import UserSettings from "../../components/tabs/UserSettings/UserSettings";
import "./dashboard.css";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Symbol Mapping");

  const TABS = [
    "Symbol Mapping",
    "Order",
    "Order Summary",
    "Positions",
    "Order Book",
    "User Settings"
  ];

  return (
    <div className="dashboard">

      <div className="mainTabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`mainTabBtn ${
              activeTab === tab ? "activeMainTab" : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mainContent">
        {activeTab === "Symbol Mapping" && <SymbolMapping />}
        {activeTab === "Order" && <Order />}
        {activeTab === "Order Summary" && <OrderSummary />}
        {activeTab === "Positions" && <Positions />}
        {activeTab === "Holdings" && <Holdings />}
        {activeTab === "User Settings" && <UserSettings />}
        {activeTab === "Order Book" && <OrderBook />}
      </div>
    </div>
  );
}
