import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Payroll from "./pages/Payroll";
import Ledger from "./pages/Ledger";
import Subcontractors from "./pages/Subcontractors";
import Commissions from "./pages/Commissions";
import Invoices from "./pages/Invoices";
import Reports from "./pages/Reports";
import Attendance from "./pages/Attendance";
import Settings from "./pages/Settings";

const nav = [
  { section: "MAIN OPERATIONS" },
  { id: "dashboard", label: "Dashboard Board", icon: "⊞" },
  { id: "invoices", label: "Invoices & Quotations", icon: "🗒" },
  { id: "projects", label: "Works & Projects", icon: "🏗" },
  { id: "payroll", label: "Payroll & Attendance", icon: "👤" },
  { id: "ledger", label: "Cashbook Ledger", icon: "📒" },
  { section: "PARTNERS" },
  { id: "subcontractors", label: "Subcontractors", icon: "🔧" },
  { id: "commissions", label: "Commission Ledger", icon: "💼" },
  { section: "ANALYTICS" },
  { id: "reports", label: "Reports & Audits", icon: "📊" },
  { section: "SYSTEM SETTING" },
  { id: "settings", label: "Settings & Backups", icon: "⚙" },
];

export default function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard setPage={setPage} />;
      case "projects": return <Projects />;
      case "invoices": return <Invoices />;
      case "payroll": return <Payroll />;
      case "ledger": return <Ledger />;
      case "subcontractors": return <Subcontractors />;
      case "commissions": return <Commissions />;
      case "attendance": return <Attendance />;
      case "reports": return <Reports />;
      case "settings": return <Settings />;
      default: return <Dashboard setPage={setPage} />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', -apple-system, sans-serif", background: "#f1f5f9" }}>
      {/* Sidebar */}
      <aside style={{ width: 260, background: "#0f172a", display: "flex", flexDirection: "column", flexShrink: 0, overflowY: "auto" }}>
        {/* Logo */}
        <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, background: "#3b82f6", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "#fff" }}>S</div>
            <div>
              <div style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 14, letterSpacing: 0.5 }}>SEVENSEAS</div>
              <div style={{ fontSize: 10, color: "#06b6d4", fontWeight: 600, letterSpacing: 1 }}>MODERN ENTERPRISES</div>
            </div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: 8, padding: "7px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 11 }}>🌐</span>
              <span style={{ fontSize: 11, color: "#94a3b8" }}>Oman Branch (Muscat)</span>
            </div>
            <span style={{ background: "#3b82f6", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4 }}>OMR</span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 10px" }}>
          {nav.map((item, i) => item.section
            ? <div key={i} style={{ fontSize: 10, color: "#475569", fontWeight: 600, letterSpacing: 1.2, padding: "14px 8px 6px" }}>{item.section}</div>
            : <button key={item.id} onClick={() => setPage(item.id)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 10px",
              borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, textAlign: "left",
              background: page === item.id ? "#1e3a5f" : "transparent",
              color: page === item.id ? "#60a5fa" : "#94a3b8",
              fontWeight: page === item.id ? 600 : 400, marginBottom: 1,
              borderLeft: page === item.id ? "3px solid #3b82f6" : "3px solid transparent",
            }}>
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              <span>{item.label}</span>
              {item.id === "settings" && <span style={{ marginLeft: "auto", background: "#1e3a5f", color: "#60a5fa", fontSize: 9, padding: "2px 6px", borderRadius: 4, border: "1px solid #3b82f6" }}>ADMIN</span>}
            </button>
          )}
        </nav>

        {/* Footer */}
        <div style={{ padding: "12px 18px", borderTop: "1px solid #1e293b" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 10, color: "#475569" }}>ENGINE PROVIDER</div>
            <div style={{ background: "#10b981", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4 }}>SYSTEM V1.2</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
            <div style={{ width: 18, height: 18, background: "#1e293b", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#60a5fa", fontWeight: 700 }}>M</div>
            <span style={{ fontSize: 11, color: "#64748b" }}>Powered by <span style={{ color: "#94a3b8", fontWeight: 600 }}>Minarva Biz</span></span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Topbar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "0 24px", height: 48, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#1e293b", letterSpacing: 0.5 }}>SEVENSEAS MODERN ENTERPRISES</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#64748b" }}>
              <span style={{ fontSize: 13 }}>🌐</span> Sultanate of Oman Portal
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#10b981" }}>
              <div style={{ width: 7, height: 7, background: "#10b981", borderRadius: "50%" }} /> Firebase Cloud (Live)
            </div>
            <button style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>⬇ INSTALL APP</button>
            <button style={{ background: "transparent", color: "#f59e0b", border: "1px solid #f59e0b", borderRadius: 6, padding: "5px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>🔑 Admin Login</button>
          </div>
        </div>
        {/* Page Content */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
