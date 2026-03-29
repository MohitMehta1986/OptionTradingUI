import { useState } from "react";
import AccountsTab from "./AccountsTab";
// import ApiSettingsTab from "./ApiSettingsTab";
// import RiskSettingsTab from "./RiskSettingsTab";
// import LogsTab from "./LogsTab";
import "./userSettings.css";

export default function UserSettings() {
  // const [active, setActive] = useState("Accounts");
  // const tabs = ["Accounts", "API", "Risk", "Logs"];

  return (
    // <div>
    //   <div className="subTabs">
    //     {tabs.map((t) => (
    //       <button
    //         key={t}
    //         className={active === t ? "activeSub" : ""}
    //         onClick={() => setActive(t)}
    //       >
    //         {t}
    //       </button>
    //     ))}
    //   </div>

    //   {active === "Accounts" && <AccountsTab />}
    //   {active === "API" && <ApiSettingsTab />}
    //   {active === "Risk" && <RiskSettingsTab />}
    //   {active === "Logs" && <LogsTab />}
    // </div>
    <>
<AccountsTab />
    </>
  );
}
