import { useState } from "react";
import { Plus, ReceiptText, Search } from "lucide-react";
import { Empty, TransactionRow } from "../components/Common";

export default function TransactionsPage({ items, onAdd, onDelete }) {
  const [query, setQuery] = useState(""),
    [type, setType] = useState("all");
  const filtered = items.filter(
    (item) =>
      (type === "all" || item.type === type) &&
      `${item.description} ${item.platform?.name}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <main className="page">
      <div className="page-top">
        <div>
          <h1>Riwayat transaksi</h1>
          <p>Lihat dan kelola seluruh arus keuanganmu.</p>
        </div>
        <button className="primary" onClick={onAdd}>
          <Plus />
          Catat transaksi
        </button>
      </div>
      <div className="panel table-panel">
        <div className="filters">
          <label>
            <Search size={17} />
            <input
              placeholder="Cari transaksi..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="all">Semua jenis</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
          <span>{filtered.length} transaksi</span>
        </div>
        {filtered.length ? (
          <div className="transaction-list roomy">
            {filtered.map((item) => (
              <TransactionRow item={item} key={item.id} onDelete={onDelete} />
            ))}
          </div>
        ) : (
          <Empty
            icon={ReceiptText}
            title="Tidak ada transaksi"
            text={
              items.length
                ? "Coba ubah kata kunci atau filter."
                : "Catat transaksi pertamamu untuk melihat riwayat."
            }
            action="Catat transaksi"
            onClick={onAdd}
          />
        )}
      </div>
    </main>
  );
}
