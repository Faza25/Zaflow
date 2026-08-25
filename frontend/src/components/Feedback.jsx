import { AlertTriangle, CheckCircle2, Info, Trash2, X } from "lucide-react";

export function Toast({ notification, onClose }) {
  const data =
    typeof notification === "string"
      ? { type: "success", message: notification }
      : notification;
  const icons = {
    success: <CheckCircle2 />,
    error: <AlertTriangle />,
    info: <Info />,
  };
  const titles = {
    success: "Berhasil",
    error: "Terjadi kesalahan",
    info: "Informasi",
  };
  return (
    <div
      className={`toast toast-${data.type || "info"}`}
      role="status"
      aria-live="polite"
    >
      <span className="toast-icon">{icons[data.type] || icons.info}</span>
      <div>
        <b>{titles[data.type] || titles.info}</b>
        <p>{data.message}</p>
      </div>
      <button onClick={onClose} aria-label="Tutup notifikasi">
        <X size={16} />
      </button>
      <i className="toast-timer" />
    </div>
  );
}

export function ConfirmDialog({ item, onCancel, onConfirm }) {
  const isPlatform = item.type === "platforms";
  return (
    <div
      className="modal-backdrop alert-backdrop"
      onMouseDown={(event) =>
        event.target === event.currentTarget && !item.loading && onCancel()
      }
    >
      <div
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <span className="confirm-icon">
          <AlertTriangle />
        </span>
        <h2 id="confirm-title">
          Hapus {isPlatform ? "platform" : "transaksi"}?
        </h2>
        <p>
          <b>{item.name}</b> akan dihapus permanen.
          {isPlatform &&
            " Seluruh transaksi dan riwayat check-in di dalamnya juga ikut terhapus."}
        </p>
        <div className="confirm-actions">
          <button
            className="secondary"
            onClick={onCancel}
            disabled={item.loading}
          >
            Batal
          </button>
          <button
            className="danger-button"
            onClick={onConfirm}
            disabled={item.loading}
          >
            <Trash2 size={16} /> {item.loading ? "Menghapus..." : "Ya, hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}
