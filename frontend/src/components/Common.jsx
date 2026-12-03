import {
  ArrowDownLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Plus,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { CATEGORY_LABELS } from "../constants/platforms";
import { formatDate, formatMoney } from "../utils/formatters";

export function Logo() {
  return (
    <span className="logo-mark">
      <TrendingUp size={20} />
    </span>
  );
}
export function Field({ label, required = true, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input required={required} {...props} />
    </label>
  );
}
export function Loader() {
  return (
    <div className="loader">
      <span />
      <p>Menyiapkan keuanganmu...</p>
    </div>
  );
}
export function Stat({ icon: Icon, label, value, tone }) {
  return (
    <div className="stat">
      <span className={`stat-icon ${tone}`}>
        <Icon />
      </span>
      <div>
        <p>{label}</p>
        <h3>{value}</h3>
        <small>Sepanjang waktu</small>
      </div>
    </div>
  );
}
export function PanelTitle({ title, action, onClick }) {
  return (
    <div className="panel-title">
      <h3>{title}</h3>
      <button onClick={onClick}>
        {action} <span>→</span>
      </button>
    </div>
  );
}
export function PlatformIcon({ item }) {
  return (
    <span
      className="platform-icon"
      style={{ background: item.color || "var(--p)" }}
    >
      {item.name?.slice(0, 2).toUpperCase()}
    </span>
  );
}
export function CategoryBadge({ category = "freelance" }) {
  return (
    <span className={`category-badge ${category}`}>
      {CATEGORY_LABELS[category] || CATEGORY_LABELS.other}
    </span>
  );
}
export function TransactionRow({ item, onDelete }) {
  return (
    <div className="transaction-row">
      <span className={`tx-icon ${item.type}`}>
        {item.type === "income" ? <ArrowDownLeft /> : <ArrowUpRight />}
      </span>
      <div>
        <b>
          {item.description ||
            (item.type === "income" ? "Pemasukan" : "Pengeluaran")}
        </b>
        <span>
          {item.platform?.name} · {formatDate(item.transaction_date)}
        </span>
      </div>
      <strong className={item.type}>
        {item.type === "income" ? "+" : "−"}{" "}
        {formatMoney(item.amount, item.currency)}
      </strong>
      {onDelete && (
        <button className="danger-icon" onClick={() => onDelete(item.id)}>
          <Trash2 size={17} />
        </button>
      )}
    </div>
  );
}
export function Empty({
  icon: Icon = BriefcaseBusiness,
  title,
  text,
  action,
  onClick,
}) {
  return (
    <div className="empty">
      <span>
        <Icon />
      </span>
      <h4>{title}</h4>
      <p>{text}</p>
      <button className="secondary" onClick={onClick}>
        <Plus size={16} />
        {action}
      </button>
    </div>
  );
}
