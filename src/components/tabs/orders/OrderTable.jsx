import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getSortedRowModel
} from "@tanstack/react-table";

import { useState, useMemo } from "react";
import  "./orderTable.css";
export default function OrderTable({ orders = [] }) {

  const [sorting, setSorting] = useState([]);
const cancelOrder = async (order) => {
   if (!order?.orderId || !order?.accountId) return;
  try {

    const res = await fetch("http://localhost:9002/api/trade/cancelorder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: order.accountId,
        orderId: order.orderId,
        variety:order.variety

      })
    });

    const data = await res.json();

    console.log("Cancel response:", data);

  } catch (err) {
    console.error("Cancel failed:", err);
  }
};
  const columns = useMemo(() => [
    { accessorKey: "orderId", header: "Order ID" },
    { accessorKey: "accountId", header: "Account" },
    { accessorKey: "tradingSymbol", header: "Symbol" },
        {accessorKey:"orderType", header: "Order Type"},
   {
  accessorKey: "transactionType",
  header: "Side",
  cell: ({ getValue }) => {
    const value = getValue();

    return (
      <span className={value === "BUY" ? "buy" : "sell"}>
        {value}
      </span>
    );
  }
},
    { accessorKey: "price", header: "Price" },
    { accessorKey: "quantity", header: "Qty" },
{
  accessorKey: "status",
  header: "Status",
cell: ({ getValue }) => {
  const status = getValue() || "";

    return (
      <span className={`status ${status?.toLowerCase?.() || ""}`}>
        {status}
      </span>
    );
  }
},
{
  header: "Action",
  cell: ({ row }) => {

    const order = row.original;
    const status = order.status;

    const finished = ["COMPLETE", "CANCELLED", "REJECTED"];

    if (finished.includes(status)) {
      return <span className="completed">Completed</span>;
    }

    if (order.orderType === "LIMIT") {
      return (
        <button
          className="exitBtn"
          onClick={() => cancelOrder(order)}
        >
          Cancel
        </button>
      );
    }

    return "—";
  }
}
  ], []);
const safeOrders = Array.isArray(orders) ? orders : [];
  const table = useReactTable({
    data: safeOrders,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  return (
    <div className="tabRoot">
    <div className="ordersTableWrap">

      <table className="ordersTable">

        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  style={{ cursor: "pointer" }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}

                  {{
                    asc: " 🔼",
                    desc: " 🔽"
                  }[header.column.getIsSorted()] ?? null}

                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(
                    cell.column.columnDef.cell ?? cell.column.columnDef.accessorKey,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>

    </div>
    </div>
  );
}