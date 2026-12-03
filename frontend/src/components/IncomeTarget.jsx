import { useState } from "react";
import { Target, Trophy, Pencil } from "lucide-react";
import { formatMoney } from "../utils/formatters";
import "./IncomeTarget.css";

export default function IncomeTarget({ target, onSave }) {
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const progress = target
    ? Math.min(100, (target.earned / target.amount) * 100)
    : 0;
  const achieved = target && target.earned >= target.amount;

  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      await onSave(values);
      setEditing(false);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className={`income-target ${achieved ? "achieved" : ""}`}
      aria-labelledby="income-target-title"
    >
      <div className="income-target-heading">
        <span className="income-target-icon">
          {achieved ? <Trophy /> : <Target />}
        </span>
        <div>
          <h2 id="income-target-title">Target penghasilan</h2>
          <p>Total pemasukan seluruh platform, sepanjang waktu.</p>
        </div>
        {!editing && (
          <button
            className="secondary"
            onClick={() => {
              setError("");
              setEditing(true);
            }}
          >
            <Pencil size={14} />
            {target ? "Ubah target" : "Atur target"}
          </button>
        )}
      </div>
      {editing ? (
        <form onSubmit={submit} className="income-target-form">
          <label>
            Jumlah target
            <input
              name="amount"
              type="number"
              min="0.01"
              max="999999999999"
              step="0.01"
              required
              defaultValue={target?.amount ?? 100}
              autoFocus
              disabled={busy}
            />
          </label>
          <label>
            Mata uang
            <select
              name="currency"
              defaultValue={target?.currency ?? "USD"}
              disabled={busy}
            >
              {["USD", "IDR", "EUR", "GBP", "SGD", "AUD", "JPY"].map(
                (currency) => (
                  <option key={currency}>{currency}</option>
                ),
              )}
            </select>
          </label>
          <button className="primary" disabled={busy}>
            {busy ? "Menyimpan..." : "Simpan target"}
          </button>
          <button
            type="button"
            className="secondary"
            disabled={busy}
            onClick={() => setEditing(false)}
          >
            Batal
          </button>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </form>
      ) : target ? (
        <>
          <div className="income-target-values">
            <div>
              <strong>{formatMoney(target.earned, target.currency)}</strong>
              <span> dari {formatMoney(target.amount, target.currency)}</span>
            </div>
            <b>
              {progress.toLocaleString("id-ID", { maximumFractionDigits: 1 })}%
            </b>
          </div>
          <div
            className="income-target-progress"
            role="progressbar"
            aria-label="Progres target penghasilan"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <p className="income-target-caption">
            {achieved
              ? "Target tercapai! Kamu bisa menetapkan target berikutnya."
              : `Kurang ${formatMoney(Math.max(0, target.amount - target.earned), target.currency)} untuk mencapai target.`}{" "}
            <span>Konversi mengikuti kurs yang digunakan dashboard.</span>
          </p>
        </>
      ) : (
        <p className="income-target-caption">
          Tetapkan tujuan pertamamu, misalnya US$100. Progres otomatis bertambah
          saat pemasukan dicatat.
        </p>
      )}
    </section>
  );
}
