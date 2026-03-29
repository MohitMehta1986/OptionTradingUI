import { useState, useEffect, useMemo } from "react";
import { useTrading } from "../../context/TradingContext";

import {
  useReactTable,
  getCoreRowModel,
  flexRender
} from "@tanstack/react-table";

import "./OrderBook.css";

export default function OrderBook() {

  const { users } = useTrading();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    const loggedInUsers = users.filter(u => u.loggedIn);
    if (loggedInUsers.length === 0) return;

    setLoading(true);

    try {

      const allOrders = [];

      for (const user of loggedInUsers) {

        const res = await fetch(
          `http://localhost:8080/api/orders?userId=${user.userId}`
        );

        const data = await res.json();

        if (Array.isArray(data.orders)) {

          const ordersWithUser = data.orders.map(o => ({
            ...o,
            userId: user.userId,
            alias: user.alias
          }));

          allOrders.push(...ordersWithUser);
        }
      }

      setOrders(allOrders);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [users]);

  const columns = useMemo(() => [

    { accessorKey: "tradingsymbol", header: "Symbol" },

    { accessorKey: "exchange", header: "Exchange" },

    {
      accessorKey: "order_timestamp",
      header: "Order Time",
      cell: info => info.getValue()?.split(" ")[1]
    },

    { accessorKey: "order_id", header: "Order ID" },

    {
      accessorKey: "transaction_type",
      header: "Txn",
      cell: info => {
        const val = info.getValue();
        return (
          <span className={val === "BUY" ? "buy-text" : "sell-text"}>
            {val}
          </span>
        );
      }
    },

    {
      accessorKey: "average_price",
      header: "Avg Price",
      cell: info => Number(info.getValue() ?? 0).toFixed(2)
    },

    { accessorKey: "quantity", header: "Quantity" },

    { accessorKey: "filled_quantity", header: "Filled Qty" },

    { accessorKey: "order_type", header: "Order Type" },

    {
      accessorKey: "price",
      header: "Price",
      cell: info => Number(info.getValue() ?? 0).toFixed(2)
    },

    {
      accessorKey: "trigger_price",
      header: "Trigger",
      cell: info => Number(info.getValue() ?? 0).toFixed(2)
    },

    {
      accessorKey: "exchange_timestamp",
      header: "Exch Time",
      cell: info => info.getValue()?.split(" ")[1] || "—"
    },

    { accessorKey: "exchange_order_id", header: "Exch ID" },

    { accessorKey: "product", header: "Product" },

    { accessorKey: "validity", header: "Validity" },

    {
      accessorKey: "status",
      header: "Status",
      cell: info => (
        <span className={info.getValue()?.toLowerCase()}>
          {info.getValue()}
        </span>
      )
    },

    { accessorKey: "userId", header: "User ID" },

    { accessorKey: "alias", header: "Alias" },

    { accessorKey: "status_message", header: "Message" },

    { accessorKey: "tag", header: "Tag" }

  ], []);

  const table = useReactTable({
    data: orders,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (

    <div className="tableWrapper">

      <table className="orderTable">

        <thead>
          {table.getHeaderGroups().map(headerGroup => (

            <tr key={headerGroup.id}>

              {headerGroup.headers.map(header => (

                <th key={header.id}>

                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}

                </th>

              ))}

            </tr>

          ))}
        </thead>

        <tbody>

          {loading && (
            <tr>
              <td colSpan={columns.length}>Loading...</td>
            </tr>
          )}

          {table.getRowModel().rows.map(row => (

            <tr key={row.id}>

              {row.getVisibleCells().map(cell => (

                <td key={cell.id}>

                  {flexRender(
                    cell.column.columnDef.cell ??
                    cell.column.columnDef.accessorKey,
                    cell.getContext()
                  )}

                </td>

              ))}

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}