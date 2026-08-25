import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { apiRequest } from "../services/api";
import { formatMoney, formatMonth } from "../utils/formatters";
import { CategoryBadge, Loader, Stat } from "../components/Common";

export default function StatisticsPage({ token }) {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    apiRequest("/statistics", {}, token)
      .then(setData)
      .catch((err) => setError(err.message));
  }, [token]);
  if (error)
    return (
      <main className="page">
        <div className="panel stats-error">
          <AlertTriangle />
          <h3>Statistik belum dapat dimuat</h3>
          <p>{error}</p>
        </div>
      </main>
    );
  if (!data) return <Loader />;
  const { summary, monthly, platforms, categories } = data;
  const maxMonthly = Math.max(
      ...monthly.flatMap((item) => [item.income, item.expense]),
      1,
    ),
    totalPlatform = platforms.reduce((sum, item) => sum + item.value, 0) || 1,
    maxPlatform = Math.max(...platforms.map((item) => item.value), 1),
    change = Number(summary.change_percentage || 0);
  return (
    <main className="page statistics-page">
      <div className="page-top">
        <div>
          <h1>Statistik pendapatan</h1>
          <p>Pahami performa penghasilanmu selama 12 bulan terakhir.</p>
        </div>
        <span className="period-badge">12 bulan terakhir</span>
      </div>
      <section className="stats statistics-summary">
        <Stat
          icon={ArrowDownLeft}
          label="Pendapatan 12 bulan"
          value={formatMoney(summary.income_12_months)}
          tone="green"
        />
        <Stat
          icon={TrendingUp}
          label="Rata-rata per bulan"
          value={formatMoney(summary.average_monthly_income)}
          tone="purple"
        />
        <div className="stat change-stat">
          <span className={`stat-icon ${change >= 0 ? "green" : "orange"}`}>
            <ArrowUpRight />
          </span>
          <div>
            <p>Perubahan bulan ini</p>
            <h3 className={change >= 0 ? "income" : "expense"}>
              {change >= 0 ? "+" : ""}
              {change.toLocaleString("id-ID", { maximumFractionDigits: 1 })}%
            </h3>
            <small>Dibanding bulan sebelumnya</small>
          </div>
        </div>
      </section>
      <section className="panel earnings-chart-panel">
        <div className="chart-heading">
          <div>
            <h3>Tren pendapatan</h3>
            <p>Pemasukan dan pengeluaran bulanan dalam Rupiah</p>
          </div>
          <div className="chart-legend">
            <span>
              <i className="income-dot" />
              Pemasukan
            </span>
            <span>
              <i className="expense-dot" />
              Pengeluaran
            </span>
          </div>
        </div>
        <div className="bar-chart">
          {monthly.map((item) => (
            <div
              className="bar-group"
              key={item.month}
              title={`${formatMonth(item.month)}: ${formatMoney(item.income)}`}
            >
              <div className="bar-values">
                <i
                  className="income-bar"
                  style={{
                    height: `${Math.max((item.income / maxMonthly) * 100, item.income ? 3 : 0)}%`,
                  }}
                />
                <i
                  className="expense-bar"
                  style={{
                    height: `${Math.max((item.expense / maxMonthly) * 100, item.expense ? 3 : 0)}%`,
                  }}
                />
              </div>
              <span>{formatMonth(item.month)}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="statistics-grid">
        <div className="panel">
          <div className="chart-heading">
            <div>
              <h3>Kontribusi platform</h3>
              <p>Sumber pendapatan terbesar</p>
            </div>
          </div>
          {platforms.length ? (
            <div className="ranking-list">
              {platforms.slice(0, 6).map((item, index) => (
                <div className="ranking-item" key={item.id || item.name}>
                  <span className="rank">{index + 1}</span>
                  <span
                    className="ranking-color"
                    style={{ background: item.color }}
                  />
                  <div>
                    <b>{item.name}</b>
                    <span>
                      {((item.value / totalPlatform) * 100).toLocaleString(
                        "id-ID",
                        { maximumFractionDigits: 1 },
                      )}
                      % dari pendapatan
                    </span>
                    <i>
                      <em
                        style={{
                          width: `${(item.value / maxPlatform) * 100}%`,
                          background: item.color,
                        }}
                      />
                    </i>
                  </div>
                  <strong>{formatMoney(item.value)}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="mini-empty">Belum ada data pemasukan.</div>
          )}
        </div>
        <div className="panel">
          <div className="chart-heading">
            <div>
              <h3>Pendapatan per kategori</h3>
              <p>Distribusi sumber penghasilan</p>
            </div>
          </div>
          {categories.length ? (
            <div className="category-stat-list">
              {categories.map((item) => {
                const percent = (item.value / totalPlatform) * 100;
                return (
                  <div key={item.category}>
                    <div>
                      <CategoryBadge category={item.category} />
                      <b>{formatMoney(item.value)}</b>
                    </div>
                    <span>
                      <i style={{ width: `${percent}%` }} />
                    </span>
                    <small>
                      {percent.toLocaleString("id-ID", {
                        maximumFractionDigits: 1,
                      })}
                      %
                    </small>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mini-empty">Belum ada data kategori.</div>
          )}
        </div>
      </section>
    </main>
  );
}
