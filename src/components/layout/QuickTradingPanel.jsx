import { useTrading } from "../../context/TradingContext";
import { useState, useRef } from "react";
import "./QuickTradingPanel.css";

export default function QuickTradePanel() {

  const { setShowQuickPanel } = useTrading();

  const [orderType, setOrderType] = useState("LIMIT");

  const exchangeRef = useRef();
  const symbolRef = useRef();
  const qtyRef = useRef();
  const productRef = useRef();
  const priceRef = useRef();
  const triggerRef = useRef();

  const isMarket = orderType === "MARKET";
  const isLimit = orderType === "LIMIT";
  const isSLM = orderType === "SL-M";

  const placeOrder = async (transactionType) => {

    const symbol = symbolRef.current.value.trim();
    const qty = Number(qtyRef.current.value);

    if (!symbol) {
      alert("Enter trading symbol");
      return;
    }

    if (!qty || qty <= 0) {
      alert("Enter valid quantity");
      return;
    }

    if (orderType === "LIMIT" && Number(priceRef.current.value) <= 0) {
      alert("Enter valid price");
      return;
    }

    const payload = {
      exchange: exchangeRef.current.value,
      symbol: symbolRef.current.value.trim().toUpperCase(),
      quantity: Number(qtyRef.current.value),
      product: productRef.current.value,
      orderType,
      price: Number(priceRef.current.value),
      triggerPrice: Number(triggerRef.current.value),
      transactionType
    };

    try {

      const res = await fetch("http://localhost:9001/api/trade/createorder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        alert(data.message || "Order failed");
        return;
      }

      console.log("Order response:", data);
      alert("Order placed successfully");

      setShowQuickPanel(false);

    } catch (err) {

      console.error("Order API failed:", err);
      alert("Network error. Please check connection.");

    }

  };

  return (

    <div className="qtWrapper">

      <div className="qtTitleBar">
        <span className="tradingbarTitle">Quick Trade Panel</span>

        <button
          type="button"
          onClick={() => setShowQuickPanel(false)}
        >
          ✖
        </button>
      </div>

      <div className="qtBox">

        <div className="row">
          <select className="smallSelect" defaultValue="NFO" ref={exchangeRef}>
            <option>Exc...</option>
            <option>NSE</option>
            <option>NFO</option>
            <option>BSE</option>
            <option>CDS</option>
            <option>MCX</option>
            <option>BFO</option>
          </select>
        </div>

        <div className="row">
          <input
            className="fullInput"
            ref={symbolRef}
            placeholder="Enter Stock Symbol"
          />
        </div>

        <div className="row">
          <select>
            <option>Strategy</option>
            <option>DEFAULT</option>
          </select>

          <input placeholder="Qty" ref={qtyRef} />
        </div>

        <div className="row">

          <select defaultValue="MIS" ref={productRef}>
            <option>Product</option>
            <option>NONE</option>
            <option>MIS</option>
            <option>CNC</option>
            <option>NRML</option>
            <option>BO</option>
            <option>CO</option>
          </select>

          <select
            onChange={(e) => setOrderType(e.target.value)}
            defaultValue="LIMIT"
          >
            <option value="">Order Type</option>
            <option value="MARKET">MARKET</option>
            <option value="LIMIT">LIMIT</option>
            <option value="SL-M">SL-M</option>
            <option value="SL">SL</option>
          </select>

        </div>

        <div className="row">

          <div className="field">
            <label>Price</label>

            <input
              defaultValue="0"
              ref={priceRef}
              className="input-small"
              disabled={isMarket || isSLM}
            />
          </div>

          <div className="field">
            <label>Trigger</label>

            <input
              defaultValue="0"
              ref={triggerRef}
              className="input-small"
              disabled={isMarket || isLimit || isSLM}
            />
          </div>

        </div>

        <div className="row">

          <div className="field">
            <label>Target</label>

            <input
              defaultValue="0"
              className="input-small"
              disabled={isSLM}
            />
          </div>

          <div className="field">
            <label>SL</label>

            <input
              defaultValue="0"
              className="input-small"
              disabled={isSLM}
            />
          </div>

          <div className="field">
            <label>SL Trail</label>

            <input
              defaultValue="0"
              className="input-small"
              disabled={isSLM}
            />
          </div>

        </div>

        <div className="btnRow">

          <button
            className="le"
            onClick={(e) => {
              e.preventDefault();
              placeOrder("BUY");
            }}
          >
            LE
          </button>

          <button className="lx">LX</button>

          <div className="valueBox">
            <input type="checkbox" />
            <span>Value In %</span>
          </div>

          <button className="se">SE</button>

          <button className="sx">SX</button>

        </div>

        <div className="footerNote">
          Target, SL in Points. For percentage, Tick value in %.
        </div>

      </div>

    </div>

  );
}