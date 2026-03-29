import { useTrading } from "../../context/TradingContext";
import { useState } from "react";
import "./UpdateTradePanel.css";

export default function UpdateTradePanel() {

  const { setShowUpdatePanel } = useTrading();

  const [parentId, setParentId] = useState("");
  const [price, setPrice] = useState("");

  const handleUpdate = () => {

    const payload = {
      parentId,
      orderType: "LIMIT",
      price
    };

    console.log("Updating order:", payload);
  };

  return (

    <div className="utWrapper">

      <div className="utTitleBar">
        <span>Update Trade Panel</span>

        <button onClick={() => setShowUpdatePanel(false)}>
          ✖
        </button>
      </div>

      <div className="utBox">

        <div className="utRow">
          <div className="utField">
            <label className="utLabel">Parent Order ID</label>

            <input
              className="utInput"
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
              placeholder="Enter Parent Order ID"
            />
          </div>
        </div>

        <div className="utRow">

          <div className="utField">
            <label className="utLabel">Order Type</label>

            <select className="utSelect" value="LIMIT" disabled>
              <option>LIMIT</option>
            </select>
          </div>

          <div className="utField">
            <label className="utLabel">Price</label>

            <input
              className="utInput"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter new price"
            />
          </div>

        </div>

        <div className="utBtnRow">

          <button
            className="updateBtn"
            onClick={handleUpdate}
          >
            Update Order
          </button>

        </div>

      </div>

    </div>
  );
}