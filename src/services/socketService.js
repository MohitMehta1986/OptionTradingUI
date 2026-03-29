import { useMarketStore } from "../store/useMarketStore";

let socket = null;
let isConnecting = false;

export const connectSocket = () => {
  if (socket || isConnecting) return;

  isConnecting = true;

  socket = new WebSocket("ws://localhost:8080");

  socket.onopen = () => {
    console.log("WebSocket Connected");
    useMarketStore.getState().setConnection(true);
    isConnecting = false; 
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === "price") {
      useMarketStore.getState().setPrice(data.symbol, data.price);
    }
  };

  socket.onclose = () => {
    console.log("WebSocket Closed");
    useMarketStore.getState().setConnection(false);
    socket = null;
    isConnecting = false;
  };

  socket.onerror = (err) => {
    console.error("WebSocket Error:", err);
    useMarketStore.getState().setConnection(false);
    isConnecting = false; 
  };
};

export const disconnectSocket = () => {
  if (socket) {
    socket.close();
    socket = null;
    isConnecting = false; 
  }
};