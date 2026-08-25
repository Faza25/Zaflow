import {
  ArrowDownLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleCheckBig,
  Clock3,
  Plus,
  ReceiptText,
  WalletCards,
} from "lucide-react";
import { CATEGORY_LABELS } from "../constants/platforms";
import { formatMoney } from "../utils/formatters";
import {
  Empty,
  PanelTitle,
  PlatformIcon,
  Stat,
  TransactionRow,
} from "../components/Common";

function DailyCheckIn({ platforms, onCheckIn }) {
  const checked = platforms.filter((item) => item.checked_in_today).length,
    complete = checked === platforms.length;
  return (
    <section className={`daily-checkin ${complete ? "complete" : ""}`}>
      <div className="daily-checkin-heading">
        <span className="daily-checkin-icon">
          {complete ? <CircleCheckBig /> : <Clock3 />}
        </span>
        <div>
          <h3>
            {complete
              ? "Semua sudah di-check hari ini"
              : "Check-in platform hari ini"}
          </h3>
          <p>
            {checked} dari {platforms.length} platform selesai
          </p>
        </div>
        <strong>{Math.round((checked / platforms.length) * 100)}%</strong>
      </div>
      <div className="checkin-progress">
        <span style={{ width: `${(checked / platforms.length) * 100}%` }} />
      </div>
      <div className="checkin-chips">
        {platforms.map((item) => (
          <button
            key={item.id}
            className={item.checked_in_today ? "checked" : ""}
            disabled={item.check_in_loading}
            onClick={() => onCheckIn(item.id)}
          >
            <span style={{ background: item.color }}>
              {item.checked_in_today ? (
                <Check size={13} />
              ) : (
                item.name.slice(0, 2).toUpperCase()
              )}
            </span>
            {item.name}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function DashboardPage({
  summary,
  platforms,
  transactions,
  onAdd,
  navigate,
  onCheckIn,
}) {
  const net = summary.total_income - summary.total_expense;
  return (
    <main className="page">
      <section className="hero-card">
        <div>
          <span className="eyebrow">TOTAL SALDO TERCATAT</span>
          <h1>{formatMoney(net)}</h1>
          <p>Seluruh penghasilan bersih dari {platforms.length} platform</p>
        </div>
        <div className="hero-icon">
          <WalletCards />
        </div>
        <button onClick={onAdd}>
          <Plus size={18} /> Tambah transaksi
        </button>
      </section>
      <section className="stats">
        <Stat
          icon={ArrowDownLeft}
          label="Total pemasukan"
          value={formatMoney(summary.total_income)}
          tone="green"
        />
        <Stat
          icon={ArrowUpRight}
          label="Total pengeluaran"
          value={formatMoney(summary.total_expense)}
          tone="orange"
        />
        <Stat
          icon={ReceiptText}
          label="Total transaksi"
          value={`${summary.transaction_count || 0} transaksi`}
          tone="purple"
        />
      </section>
      {platforms.length > 0 && (
        <DailyCheckIn platforms={platforms} onCheckIn={onCheckIn} />
      )}
      <section className="split">
        <div className="panel">
          <PanelTitle
            title="Saldo per platform"
            action="Kelola platform"
            onClick={() => navigate("platforms")}
          />
          {platforms.length ? (
            <div className="platform-list">
              {platforms.slice(0, 4).map((item) => (
                <div className="platform-row" key={item.id}>
                  <PlatformIcon item={item} />
                  <div>
                    <b>{item.name}</b>
                    <span>
                      {CATEGORY_LABELS[item.category || "freelance"]} ·{" "}
                      {item.currency}
                    </span>
                  </div>
                  <strong>{formatMoney(item.balance, item.currency)}</strong>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              icon={BriefcaseBusiness}
              title="Belum ada platform"
              text="Tambahkan platform tempat Anda memperoleh penghasilan."
              action="Tambah platform"
              onClick={() => navigate("platforms")}
            />
          )}
        </div>
        <div className="panel">
          <PanelTitle
            title="Transaksi terbaru"
            action="Lihat semua"
            onClick={() => navigate("transactions")}
          />
          {transactions.length ? (
            <div className="transaction-list">
              {transactions.slice(0, 5).map((item) => (
                <TransactionRow item={item} key={item.id} />
              ))}
            </div>
          ) : (
            <Empty
              icon={ReceiptText}
              title="Belum ada transaksi"
              text="Catat pemasukan atau pengeluaran pertamamu."
              action="Catat sekarang"
              onClick={onAdd}
            />
          )}
        </div>
      </section>
    </main>
  );
}
