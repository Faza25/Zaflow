import {
  ArrowRightLeft,
  BarChart3,
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  ReceiptText,
  Search,
  Settings,
} from "lucide-react";
import { Logo } from "./Common";

const NAV_ITEMS = [
  ["dashboard", "Ringkasan", LayoutDashboard],
  ["platforms", "Platform", BriefcaseBusiness],
  ["transactions", "Transaksi", ReceiptText],
  ["statistics", "Statistik Pendapatan", BarChart3],
  ["conversion", "Konversi Kurs", ArrowRightLeft],
];

export function Sidebar({ page, navigate, user, onLogout, open }) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <Logo />
        <span>
          Saldo<b>Freelance</b>
        </span>
      </div>
      <nav>
        <small>MENU UTAMA</small>
        {NAV_ITEMS.map(([id, label, Icon]) => (
          <button
            className={page === id ? "active" : ""}
            onClick={() => navigate(id)}
            key={id}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
        <small>AKUN</small>
        <button
          className={page === "settings" ? "active" : ""}
          onClick={() => navigate("settings")}
        >
          <Settings size={19} />
          Pengaturan
        </button>
      </nav>
      <div className="side-footer">
        <div className="avatar">{user?.name?.[0]?.toUpperCase()}</div>
        <div>
          <b>{user?.name}</b>
          <span>{user?.email}</span>
        </div>
        <button title="Keluar" onClick={onLogout}>
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}

export function Header({ page, user, onMenu, onAdd }) {
  const labels = {
    dashboard: "Ringkasan",
    platforms: "Platform",
    transactions: "Transaksi",
    statistics: "Statistik Pendapatan",
    conversion: "Konversi Kurs",
    settings: "Pengaturan Akun",
  };
  return (
    <header>
      <button className="menu-btn" onClick={onMenu}>
        <Menu />
      </button>
      <div>
        <p>Selamat datang, {user?.name?.split(" ")[0]} 👋</p>
        <h2>{labels[page]}</h2>
      </div>
      <div className="header-actions">
        <button className="icon-btn">
          <Search size={19} />
        </button>
        <button className="primary" onClick={onAdd}>
          <Plus size={18} />
          Catat transaksi
        </button>
      </div>
    </header>
  );
}
