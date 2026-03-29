import { useState, useEffect } from "react";
import "./userSettings.css";
import { Trash2 } from "lucide-react";
import { useTrading } from "../../../context/TradingContext";
import { LogOut } from "lucide-react";
export default function AccountsTab() {
  const [selectedId, setSelectedId] = useState(null);
  const [editingCell, setEditingCell] = useState(null);
  const formatNumber = (val) => Number(val ?? 0).toFixed(2);
const { users, setUsers, setSelectedUser } = useTrading();
  const addNewRow = () => {
    const newUser = {
      id: Date.now(),
      enabled: true,
      logout: false,
      manualSqOff: false,
      loggedIn: false,
      mtm: 0,
      margin: 0,
      marketOrders: "Allowed",
      alias: "NEWUSER",
      userId: "",
      broker: "Zerodha",
      apiKey: "",
      apiSecret: "",
      historicalApi: false,
      sqOffTime: "23:55:00",
      enableNrmlSqOff: "Today"
    };

   setUsers((prev) => [...prev, newUser]);
    setSelectedId(newUser.id);
  };
const handleChange = (id, field, value) => {
 setUsers((prev) => {
  const updated = prev.map((u) =>
    u.id === id ? { ...u, [field]: value } : u
  );

  const updatedUser = updated.find((u) => u.id === id);
  setSelectedUser(updatedUser);

  return updated;
});
};
  const startEditing = (id, field) => {
    setEditingCell({ id, field });
  };

  const stopEditing = () => {
    setEditingCell(null);
  };
return (
  <div className="tabRoot">
    <div className="accountsContainer">

      <div className="accountsTable">

        <div className="accountsHeader">
          <div>Enabled</div>
          <div>Delete</div>
          <div>Logout</div>
          <div>Manual SqOff</div>
          <div>LoggedIn</div>
          <div>MTM (All)</div>
          <div>Available Margin</div>
          <div>Market Orders</div>
          <div>User Alias</div>
          <div>User ID</div>
          <div>Broker</div>
          <div>API Key</div>
          <div>API Secret</div>
          <div>Historical API</div>
          <div>SqOff Time</div>
          <div>Enable NRML SqOff</div>
        </div>

        {users.map((user) => (
          <div
            key={user.id}
            className={`accountsRow ${
              selectedId === user.id ? "selectedRow" : ""
            }`}
            onClick={() => {
              setSelectedId(user.id);
              setSelectedUser(user);
            }}
          >
            <div>
              <input
                type="checkbox"
                checked={user.enabled}
                onChange={(e) =>
                  handleChange(user.id, "enabled", e.target.checked)
                }
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div
              className="deleteIcon"
              onClick={(e) => {
                e.stopPropagation();
                setUsers((prev) => prev.filter((u) => u.id !== user.id));
                if (selectedId === user.id) {
                  setSelectedId(null);
                  setSelectedUser(null);
                }
              }}
            >
              <Trash2 size={14} className="cursorPointer" />
            </div>

            <div
              className="logoutIcon"
              onClick={async (e) => {
                e.stopPropagation();

                await fetch("http://localhost:8080/api/logout", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    userId: user.userId
                  })
                });

                setUsers(prev =>
                  prev.map(u =>
                    u.id === user.id
                      ? { ...u, loggedIn: false, margin: 0, mtm: 0 }
                      : u
                  )
                );
              }}
            >
              <LogOut size={14} />
            </div>

            <div>
              <input
                type="checkbox"
                checked={user.manualSqOff}
                onChange={(e) =>
                  handleChange(user.id, "manualSqOff", e.target.checked)
                }
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div>
              <span
                className={
                  user.loggedIn
                    ? "statusCircle"
                    : "statusCircle red"
                }
              ></span>
            </div>

            <div>{formatNumber(user.mtm)}</div>
            <div>{formatNumber(user.margin?.availableCash)}</div>
            <div>{user.marketOrders}</div>

            <div onDoubleClick={() => startEditing(user.id, "alias")}>
              {editingCell?.id === user.id &&
              editingCell?.field === "alias" ? (
                <input
                  autoFocus
                  value={user.alias}
                  onChange={(e) =>
                    handleChange(user.id, "alias", e.target.value)
                  }
                  onBlur={stopEditing}
                  onKeyDown={(e) =>
                    e.key === "Enter" && stopEditing()
                  }
                />
              ) : (
                user.alias
              )}
            </div>

            <div onDoubleClick={() => startEditing(user.id, "userId")}>
              {editingCell?.id === user.id &&
              editingCell?.field === "userId" ? (
                <input
                  autoFocus
                  value={user.userId}
                  onChange={(e) =>
                    handleChange(user.id, "userId", e.target.value)
                  }
                  onBlur={stopEditing}
                  onKeyDown={(e) =>
                    e.key === "Enter" && stopEditing()
                  }
                />
              ) : (
                user.userId
              )}
            </div>

            <div onDoubleClick={() => startEditing(user.id, "broker")}>
              {editingCell?.id === user.id &&
              editingCell?.field === "broker" ? (
                <input
                  autoFocus
                  value={user.broker}
                  onChange={(e) =>
                    handleChange(user.id, "broker", e.target.value)
                  }
                  onBlur={stopEditing}
                  onKeyDown={(e) =>
                    e.key === "Enter" && stopEditing()
                  }
                />
              ) : (
                user.broker
              )}
            </div>

            <div onDoubleClick={() => startEditing(user.id, "apiKey")}>
              {editingCell?.id === user.id &&
              editingCell?.field === "apiKey" ? (
                <input
                  type="text"
                  autoFocus
                  value={user.apiKey}
                  onChange={(e) =>
                    handleChange(user.id, "apiKey", e.target.value)
                  }
                  onBlur={stopEditing}
                  onKeyDown={(e) =>
                    e.key === "Enter" && stopEditing()
                  }
                />
              ) : (
                user.apiKey ? "******" : ""
              )}
            </div>

            <div onDoubleClick={() => startEditing(user.id, "apiSecret")}>
              {editingCell?.id === user.id &&
              editingCell?.field === "apiSecret" ? (
                <input
                  type="password"
                  autoFocus
                  value={user.apiSecret}
                  onChange={(e) =>
                    handleChange(user.id, "apiSecret", e.target.value)
                  }
                  onBlur={stopEditing}
                  onKeyDown={(e) =>
                    e.key === "Enter" && stopEditing()
                  }
                />
              ) : (
                user.apiSecret ? "******" : ""
              )}
            </div>

            <div>
              <input
                type="checkbox"
                checked={user.historicalApi}
                onChange={(e) =>
                  handleChange(user.id, "historicalApi", e.target.checked)
                }
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div>{user.sqOffTime}</div>
            <div>{user.enableNrmlSqOff}</div>
          </div>
        ))}

      </div>

      <button className="addRowBtn" onClick={addNewRow}>
        + Add New Account
      </button>

    </div>
  </div>
);
}
