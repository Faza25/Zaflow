import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleCheck,
  Plus,
  ReceiptText,
  Wallet,
} from "lucide-react";
import { CATEGORY_LABELS } from "../constants/platforms";
import { formatMoney } from "../utils/formatters";
import { Empty, PlatformIcon, TransactionRow } from "../components/Common";
import IncomeTarget from "../components/IncomeTarget";
import "./DashboardPage.css";

function SectionHeading({ id, icon: Icon, title, action, onAction }) {
  return (
    <div className="overview-section-heading">
      <h2 id={id}>
        <Icon size={20} aria-hidden="true" />
        {title}
      </h2>
      <button className="secondary" type="button" onClick={onAction}>
        {action} <ArrowRight size={15} />
      </button>
    </div>
  );
}

function BalanceCard({ summary, platformCount }) {
  const income = Number(summary.total_income) || 0;
  const expense = Number(summary.total_expense) || 0;

  return (
    <section className="overview-balance" aria-labelledby="balance-title">
      <span className="overview-wallet" aria-hidden="true">
        <Wallet />
      </span>
      <div className="overview-balance-main">
        <h1 id="balance-title">Saldo bersih</h1>
        <strong>{formatMoney(income - expense)}</strong>
        <p>Sepanjang waktu · {platformCount} platform</p>
      </div>
      <dl className="overview-balance-flows">
        <div className="overview-flow">
          <span className="overview-flow-icon income">
            <ArrowDownLeft size={20} />
          </span>
          <div>
            <dt>Total masuk</dt>
            <dd>{formatMoney(income)}</dd>
          </div>
        </div>
        <div className="overview-flow">
          <span className="overview-flow-icon expense">
            <ArrowUpRight size={20} />
          </span>
          <div>
            <dt>Total keluar</dt>
            <dd>{formatMoney(expense)}</dd>
          </div>
        </div>
      </dl>
    </section>
  );
}

function CheckInPanel({ platforms, onCheckIn, navigate }) {
  const completed = platforms.filter(
    (platform) => platform.checked_in_today,
  ).length;
  const remaining = platforms.length - completed;
  return (
    <section className="overview-checkin" aria-labelledby="checkin-title">
      <SectionHeading
        id="checkin-title"
        icon={CircleCheck}
        title="Check-in platform"
        action="Semua platform"
        onAction={() => navigate("platforms")}
      />
      {platforms.length > 0 ? (
        <div className="overview-checkin-surface">
          <div className="overview-checkin-summary">
            <p>
              {remaining
                ? `${remaining} platform masih menunggu untuk dicek hari ini.`
                : "Semua platform sudah dicek hari ini!"}
            </p>
            <strong>
              {completed}/{platforms.length} selesai
            </strong>
          </div>
          <progress
            value={completed}
            max={platforms.length}
            aria-label="Progres check-in hari ini"
          />
          <div className="overview-checkin-list">
            {platforms.map((platform) => (
              <button
                type="button"
                key={platform.id}
                className={`overview-checkin-item ${platform.checked_in_today ? "is-done" : ""}`}
                onClick={() => onCheckIn(platform.id)}
                disabled={platform.check_in_loading}
                aria-pressed={Boolean(platform.checked_in_today)}
                title={
                  platform.checked_in_today
                    ? "Batalkan check-in hari ini"
                    : "Tandai sudah dicek hari ini"
                }
              >
                <PlatformIcon item={platform} />
                <span className="overview-checkin-name">
                  <b>{platform.name}</b>
                  <small>
                    {CATEGORY_LABELS[platform.category] || "Platform"}
                  </small>
                </span>
                <span className="overview-checkin-toggle">
                  {platform.checked_in_today ? (
                    <>
                      <Check size={14} /> Selesai
                    </>
                  ) : (
                    <>
                      <Plus size={14} /> Check-in
                    </>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="overview-checkin-surface">
          <Empty
            icon={CircleCheck}
            title="Belum ada platform untuk check-in"
            text="Tambahkan platform untuk memulai check-in harian."
            action="Tambah platform"
            onClick={() => navigate("platforms")}
          />
        </div>
      )}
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
  onSaveTarget,
}) {
  return (
    <main className="overview-page">
      <BalanceCard summary={summary} platformCount={platforms.length} />
      <CheckInPanel
        platforms={platforms}
        onCheckIn={onCheckIn}
        navigate={navigate}
      />
      <div className="overview-detail-grid">
        <section
          className="overview-panel"
          aria-labelledby="recent-transactions-title"
        >
          <SectionHeading
            id="recent-transactions-title"
            icon={ReceiptText}
            title="Transaksi terbaru"
            action="Lihat semua"
            onAction={() => navigate("transactions")}
          />
          {transactions.length ? (
            <div className="overview-transactions">
              {transactions.slice(0, 5).map((transaction) => (
                <TransactionRow item={transaction} key={transaction.id} />
              ))}
            </div>
          ) : (
            <Empty
              icon={ReceiptText}
              title="Belum ada transaksi"
              text="Catat pemasukan atau pengeluaran pertamamu."
              action="Catat transaksi"
              onClick={onAdd}
            />
          )}
          {summary.transaction_count > 0 && (
            <p className="overview-panel-footnote">
              {summary.transaction_count} transaksi tercatat sepanjang waktu.
            </p>
          )}
        </section>

        <IncomeTarget target={summary.income_target} onSave={onSaveTarget} />

        <section
          className="overview-panel"
          aria-labelledby="platform-balances-title"
        >
          <SectionHeading
            id="platform-balances-title"
            icon={BriefcaseBusiness}
            title="Saldo per platform"
            action="Kelola platform"
            onAction={() => navigate("platforms")}
          />
          {platforms.length ? (
            <div className="overview-platform-list">
              {platforms.slice(0, 4).map((platform) => (
                <div className="overview-platform-row" key={platform.id}>
                  <PlatformIcon item={platform} />
                  <div>
                    <b>{platform.name}</b>
                    <small>
                      {CATEGORY_LABELS[platform.category] || "Platform"} ·{" "}
                      {platform.currency}
                    </small>
                  </div>
                  <strong>
                    {formatMoney(platform.balance, platform.currency)}
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              icon={BriefcaseBusiness}
              title="Belum ada saldo platform"
              text="Saldo dari platform yang kamu tambahkan akan muncul di sini."
              action="Tambah platform"
              onClick={() => navigate("platforms")}
            />
          )}
          {platforms.length > 4 && (
            <p className="overview-panel-footnote">
              Menampilkan 4 dari {platforms.length} platform.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
