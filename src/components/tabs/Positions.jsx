import { useEffect, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getSortedRowModel
} from "@tanstack/react-table";
import useMarketSocket from "../../hooks/useMarketSocket";
import "./Positions.css";
import { useMarketStore } from "../../store/useMarketStore";
export default function Positions() {
  useMarketSocket();

  const [positions, setPositions] = useState([]);
  const [sorting, setSorting] = useState([]);

  const livePnLData = useMarketStore((state) => state.positions);

  const fetchPositions = async () => {
    try {
      const res = await fetch("http://localhost:9001/positions/all");
      const data = await res.json();
    const pnlMap = {};

(livePnLData || []).forEach((p) => {
  pnlMap[p.symbol] = p.unrealizedPnL;
});

      const rows = [];

      Object.entries(data).forEach(([clientId, positions]) => {
        positions.forEach((p) => {
          rows.push({
            clientId,
            symbol: p.tradingSymbol,
            quantity: p.netQuantity,
            avgPrice: p.buyPrice,
            ltp: p.lastPrice,
            pnl: p.pnl,
            livePnl: pnlMap[p.symbol],
            exchange: p.exchange,
            product: p.product
          });
        });
      });

      setPositions(rows);

    } catch (err) {
      console.error("Failed to fetch positions", err);
    }
  };

useEffect(() => {
  fetchPositions();
  const interval = setInterval(fetchPositions, 3000);
  return () => clearInterval(interval);
}, [livePnLData]);  

  const exitPosition = async (pos) => {
    try {
      const res = await fetch(
        `http://localhost:9002/squareoff/${pos.clientId}/${pos.symbol}`,
        { method: "POST" }
      );

      if (!res.ok) {
        throw new Error("Squareoff failed");
      }

      await fetchPositions();

    } catch (err) {
      console.error("Exit position error:", err);
    }
  };

  const columns = [
    { accessorKey: "clientId", header: "Client" },
    { accessorKey: "symbol", header: "Symbol" },
    { accessorKey: "quantity", header: "Qty" },
    { accessorKey: "avgPrice", header: "Avg" },
    { accessorKey: "ltp", header: "LTP" },

    {
      accessorKey: "livePnl",
      header: "Live PnL",
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <span className={value >= 0 ? "pnlPositive" : "pnlNegative"}>
            {value >= 0 ? "+" : ""}
            {value?.toFixed(2)}
          </span>
        );
      }
    },

    {
      accessorKey: "pnl",
      header: "PnL",
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <span className={value >= 0 ? "pnlPositive" : "pnlNegative"}>
            {value >= 0 ? "+" : ""}
            {value}
          </span>
        );
      }
    },

    {
      header: "Action",
      cell: ({ row }) => {
        const pos = row.original;

        if (pos.quantity > 0) {
          return (
            <button
              className="sellBtn"
              onClick={() => exitPosition(pos)}
            >
              SELL
            </button>
          );
        }

        if (pos.quantity < 0) {
          return (
            <button
              className="buyBtn"
              onClick={() => exitPosition(pos)}
            >
              BUY
            </button>
          );
        }

        return <div className="squareBtn">Completed</div>;
      }
    }
  ];

  const table = useReactTable({
    data: positions,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  return (
    <div className="tabRoot">
      <div className="accountsWrapper">
        <table className="ordersTable">
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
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
    </div>
  );
}