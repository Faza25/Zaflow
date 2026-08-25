import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { PLATFORM_COLORS } from "../constants/platforms";
import { Field } from "./Common";

function Modal({ title, subtitle, close, children }) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && close()}
    >
      <div className="modal">
        <button className="modal-close" onClick={close}>
          <X />
        </button>
        <h2>{title}</h2>
        <p>{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

export function PlatformModal({ close, save }) {
  return (
    <Modal
      title="Tambah platform"
      subtitle="Masukkan sumber penghasilan yang ingin Anda pantau."
      close={close}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save(Object.fromEntries(new FormData(event.currentTarget)));
        }}
      >
        <Field
          label="Nama platform"
          name="name"
          placeholder="Contoh: Upwork, Prolific, User Interviews"
        />
        <label className="field">
          <span>Kategori</span>
          <select name="category">
            <option value="freelance">Freelance</option>
            <option value="survey">Survei Online</option>
            <option value="research">Research</option>
            <option value="other">Lainnya</option>
          </select>
        </label>
        <label className="field">
          <span>Mata uang</span>
          <select name="currency">
            <option>USD</option>
            <option>IDR</option>
            <option>EUR</option>
            <option>GBP</option>
            <option>SGD</option>
            <option>AUD</option>
          </select>
        </label>
        <label className="field">
          <span>Warna identitas</span>
          <div className="color-options">
            {PLATFORM_COLORS.map((color, index) => (
              <label key={color} style={{ background: color }}>
                <input
                  type="radio"
                  name="color"
                  value={color}
                  defaultChecked={!index}
                />
                <i>✓</i>
              </label>
            ))}
          </div>
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Batal
          </button>
          <button className="primary">Simpan platform</button>
        </div>
      </form>
    </Modal>
  );
}

export function TransactionModal({ platforms, close, save, onNeedPlatform }) {
  const [type, setType] = useState("income");
  if (!platforms.length)
    return (
      <Modal
        title="Platform diperlukan"
        subtitle="Tambahkan setidaknya satu platform sebelum mencatat transaksi."
        close={close}
      >
        <button className="primary full" onClick={onNeedPlatform}>
          Tambah platform
        </button>
      </Modal>
    );
  return (
    <Modal
      title="Catat transaksi"
      subtitle="Tambahkan pemasukan atau pengeluaran baru."
      close={close}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save(Object.fromEntries(new FormData(event.currentTarget)));
        }}
      >
        <div className="type-tabs">
          <button
            type="button"
            className={type === "income" ? "selected" : ""}
            onClick={() => setType("income")}
          >
            <ArrowDownLeft />
            Pemasukan
          </button>
          <button
            type="button"
            className={type === "expense" ? "selected expense-tab" : ""}
            onClick={() => setType("expense")}
          >
            <ArrowUpRight />
            Pengeluaran
          </button>
          <input type="hidden" name="type" value={type} />
        </div>
        <label className="field">
          <span>Platform</span>
          <select name="platform_id">
            {platforms.map((platform) => (
              <option value={platform.id} key={platform.id}>
                {platform.name} · {platform.currency}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Jumlah"
          name="amount"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="0"
        />
        <Field
          label="Keterangan"
          name="description"
          placeholder={
            type === "income"
              ? "Contoh: Proyek desain logo"
              : "Contoh: Biaya layanan"
          }
        />
        <Field
          label="Tanggal transaksi"
          name="transaction_date"
          type="date"
          defaultValue={new Date().toISOString().slice(0, 10)}
        />
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Batal
          </button>
          <button className="primary">Simpan transaksi</button>
        </div>
      </form>
    </Modal>
  );
}
