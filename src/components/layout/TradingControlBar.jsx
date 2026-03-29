import { useTrading } from "../../context/TradingContext";
import { useMarketStore } from "../../store/useMarketStore";

export default function TradingControlBar() {
  const {
    tradingStarted,
    setTradingStarted,
    selectedUser,
    verifyUser,
    setShowQuickPanel,
    setShowUpdatePanel,
  } = useTrading();

  return (
 <div className="bottomSection">
      <div className="bottomButtons">

        {/* LEFT SIDE */}
        <div className="leftButtons">
          <button
            className="verifyBtn"
            disabled={!selectedUser}
            onClick={verifyUser}
          >
            Verify API Login
          </button>

          <button
            className="startBtn"
            disabled={
              !selectedUser ||
              !selectedUser.loggedIn ||
              tradingStarted
            }
            onClick={() => setTradingStarted(true)}
          >
            Start Trading
          </button>

          <button
            className="stopBtn"
            disabled={!tradingStarted}
            onClick={() => setTradingStarted(false)}
          >
            Stop Trading
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="rightButtons">
          <button
            className="quickBtn"
            disabled={!selectedUser || !selectedUser.loggedIn}
            onClick={() => {
              if (!selectedUser?.loggedIn) return;
              setShowQuickPanel(true);
            }}
          >
            Quick Trade Panel
          </button>

          <button
            className="updateButton"
            disabled={!selectedUser || !selectedUser.loggedIn}
            onClick={() => {
              if (!selectedUser?.loggedIn) return;
              setShowUpdatePanel(true);
            }}
          >
            Update Trade
          </button>
        </div>

      </div>
    </div>
  );
}