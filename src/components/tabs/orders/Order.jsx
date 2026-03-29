import { useState, useEffect } from "react";
import OrderTable from "./OrderTable";
export default function Order() {

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {

      const res = await fetch("http://localhost:9001/orders/all");

      const data = await res.json();

      console.log("API response:", data);

      const ordersArray = Object.values(data || {}).flat();

      setOrders(ordersArray);

    } catch (error) {
      console.error("Fetch error:", error);
      setOrders([]);
    }
  };

  useEffect(() => {

    fetchOrders();

    const interval = setInterval(fetchOrders, 2000);

    return () => clearInterval(interval);

  }, []);

  return <OrderTable orders={orders} />;
}