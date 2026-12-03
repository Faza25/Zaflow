import {
  ArrowRightLeft,
  BarChart3,
  BriefcaseBusiness,
  House,
  LogOut,
  Menu,
  Plus,
  ReceiptText,
  Settings,
  Target,
  Wallet,
} from "lucide-react";
import { formatMoney } from "../utils/formatters";

const NAV_ITEMS = [
  ["dashboard", "Dasbor", House],
  ["platforms", "Platform", BriefcaseBusiness],
  ["transactions", "Transaksi", ReceiptText],
  ["statistics", "Statistik", BarChart3],
  ["conversion", "Konversi Kurs", ArrowRightLeft],
];

export function Sidebar({ page, navigate, onLogout, open }) {
  return (
    <aside id="workspace-sidebar" className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-brand">
        <img src={`${import.meta.env.BASE_URL}zaflow_logo.png`} alt="ZaFlow" />
      </div>
      <nav aria-label="Menu utama">
        {NAV_ITEMS.map(([id, label, Icon]) => (
          <button
            className={page === id ? "active" : ""}
            aria-current={page === id ? "page" : undefined}
            onClick={() => navigate(id)}
            key={id}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
        <hr />
        <button
          className={page === "settings" ? "active" : ""}
          aria-current={page === "settings" ? "page" : undefined}
          onClick={() => navigate("settings")}
        >
          <Settings size={19} />
          Pengaturan
        </button>
      </nav>
      <div className="side-footer">
        <button onClick={onLogout}>
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </aside>
  );
}

export function Header({
  page,
  user,
  summary,
  menuOpen,
  onMenu,
  onAdd,
  onSettings,
}) {
  const labels = {
    dashboard: "Ringkasan",
    platforms: "Platform",
    transactions: "Transaksi",
    statistics: "Statistik",
    conversion: "Konversi Kurs",
    settings: "Pengaturan Akun",
  };
  const names = user?.name?.trim().split(/\s+/).filter(Boolean) ?? [];
  const initials = names
    .slice(0, 2)
    .map((name) => name[0])
    .join("");
  const hasBalance =
    summary.total_income != null && summary.total_expense != null;
  return (
    <header className="workspace-header">
      <button
        className="menu-btn"
        aria-label="Menu utama"
        aria-expanded={menuOpen}
        aria-controls="workspace-sidebar"
        onClick={onMenu}
      >
        <Menu />
      </button>
      <h2 className="workspace-title">
        <Target size={23} aria-hidden="true" />
        <span>
          {page === "dashboard"
            ? names[0]
              ? `Hai, ${names[0]}!`
              : "Dasbor"
            : labels[page]}
        </span>
      </h2>
      <div className="header-actions">
        {hasBalance && (
          <div className="header-balance" aria-label="Saldo bersih">
            <Wallet size={15} aria-hidden="true" />
            {formatMoney(
              Number(summary.total_income) - Number(summary.total_expense),
            )}
          </div>
        )}
        <button
          className="primary"
          aria-label="Catat transaksi"
          onClick={onAdd}
        >
          <Plus size={18} />
          <span>Catat transaksi</span>
        </button>
        <button
          className="avatar"
          onClick={onSettings}
          aria-label="Pengaturan akun"
          title={user?.email}
        >
          {initials || <Settings size={18} />}
        </button>
      </div>
    </header>
  );
}
