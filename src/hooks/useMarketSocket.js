import { useEffect, useRef } from "react";
import { useMarketStore } from "../store/useMarketStore";

export default function useMarketSocket() {
  const socketRef = useRef(null);

  useEffect(() => {
    if (socketRef.current) return;

    const tickSocket = new WebSocket("ws://localhost:9002/ticks");
    const pnlSocket = new WebSocket(
      "ws://localhost:9002/pnl?accountId=TOC072"
    );
    const commandSocket = new WebSocket("ws://localhost:9002/commands");

    tickSocket.onopen = () => {
      useMarketStore.getState().setConnection(true);
    };
    tickSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      const price =
        data.price ??
        data.last_price ??
        data.ltp ??
        data.lastTradedPrice;

      if (price !== undefined && price !== null) {
        useMarketStore.getState().setPrice("NIFTY", price);
      }
    };

    pnlSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
  console.log(" PNL SOCKET DATA:", data);

      if (Array.isArray(data)) {
        useMarketStore.getState().setPnL(data);
        return;
      }

      if (data.type === "PNL_UPDATE") {
        useMarketStore.getState().setPnL(data.positions);
      }
    };

    tickSocket.onclose = () => {
      useMarketStore.getState().setConnection(false);
    };

    commandSocket.onopen = () => {
      const payload = {
        type: "START",
        apiKey: "zyppp731lbi6co2g",
        accessToken: "qhG7qQruCNRpWKrJnriRab5QfNA9cy56",
      };

      commandSocket.send(JSON.stringify(payload));
    };

    socketRef.current = tickSocket;

    return () => {
      tickSocket.close();
      pnlSocket.close();
      commandSocket.close();
      socketRef.current = null;
    };
  }, []);
}