import { useEffect, useState } from "react";

export default function TradingTest() {
  const [commandSocket, setCommandSocket] = useState(null);
  const [tickSocket, setTickSocket] = useState(null);
  const [nifty, setNifty] = useState(null);
  const [status, setStatus] = useState("Disconnected");
useEffect(() => {
const cmdSocket = new WebSocket("ws://127.0.0.1:9002/commands")
  cmdSocket.onopen = () => {
    console.log("Command socket connected");
    setStatus("Command Connected");
  };

  cmdSocket.onclose = (e) => {
    console.log("Command socket closed", e);
  };

  cmdSocket.onerror = (err) => {
    console.error("Command socket error", err);
  };

  setCommandSocket(cmdSocket);

  return () => cmdSocket.close();
}, []);
  useEffect(() => {
const tSocket = new WebSocket("ws://127.0.0.1:9002/ticks")
    tSocket.onopen = () => {
      console.log("Tick socket connected");
    };

    tSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Tick received:", data);
      setNifty(data.price);
    };

    tSocket.onerror = (err) => {
      console.error("Tick socket error", err);
    };

    setTickSocket(tSocket);

    return () => tSocket.close();
  }, []);

  const startTrading = () => {
    if (!commandSocket) return;

    const startCommand = {
      type: "START",
      apiKey: "zyppp731lbi6co2g",
      accessToken: "UlPyqIG2uBH2DglUJLmDDqm0wd8z0TR2"
    };

    commandSocket.send(JSON.stringify(startCommand));
    setStatus("Trading Started");
  };

  const stopTrading = () => {
    if (!commandSocket) return;

    const stopCommand = {
      type: "STOP"
    };

    commandSocket.send(JSON.stringify(stopCommand));
    setStatus("Trading Stopped");
    setNifty(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Trading Test</h2>

      <div>Status: {status}</div>
      <div style={{ fontSize: 24, marginTop: 10 }}>
        NIFTY: {nifty ? nifty : "--"}
      </div>

      <button onClick={startTrading} style={{ marginRight: 10 }}>
        Start Trading
      </button>

      <button onClick={stopTrading}>
        Stop Trading
      </button>
    </div>
  );
}