import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { connectSocket, disconnectSocket } from "../services/socketService.js";

const TradingContext = createContext();

export function TradingProvider({ children }) {

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("accounts");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(users));
  }, [users]);

  const [tradingStarted, setTradingStarted] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showQuickPanel, setShowQuickPanel] = useState(false);
  const [showUpdatePanel,setShowUpdatePanel] = useState(false);
const verifyUser = useCallback(async () => {

  if (!selectedUser?.userId) {
    alert("Enter Zerodha User ID first");
    return;
  }

  try {

    const res = await fetch("http://localhost:9001/positions/margin");

    const data = await res.json();

    const userMargin = data.find(
      (m) => m.clientId === selectedUser.userId
    );

    if (!userMargin) {
      alert("User margin not found");
      return;
    }

    setUsers(prev =>
      prev.map(u =>
        u.id === selectedUser.id
          ? { ...u, loggedIn: true, margin: userMargin }
          : u
      )
    );

    setSelectedUser(prev => ({
      ...prev,
      loggedIn: true,
      margin: userMargin
    }));

    alert("API Verified Successfully");

  } catch (err) {

    console.error(err);
    alert("Server error");

  }

}, [selectedUser]);
useEffect(() => {
  if (tradingStarted && selectedUser?.loggedIn) {
    connectSocket();
  } else {
    disconnectSocket();
  }

  return () => disconnectSocket();
}, [tradingStarted, selectedUser]);
  const value = useMemo(() => ({
    users,
    setUsers,
    tradingStarted,
    setTradingStarted,
    selectedUser,
    setSelectedUser,
    verifyUser,
    showQuickPanel,
      showUpdatePanel,      
    setShowQuickPanel,
    setShowUpdatePanel,
  }), [
    users,
    tradingStarted,
    selectedUser,
    verifyUser,
    showQuickPanel,
    showUpdatePanel
  ]);

  return (
    <TradingContext.Provider value={value}>
      {children}
    </TradingContext.Provider>
  );
}

export function useTrading() {
  return useContext(TradingContext);
}