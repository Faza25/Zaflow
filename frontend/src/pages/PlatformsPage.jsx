import { useState } from "react";
import {
  BriefcaseBusiness,
  CircleCheckBig,
  Clock3,
  MoreHorizontal,
  Plus,
  Trash2,
} from "lucide-react";
import { CATEGORY_LABELS } from "../constants/platforms";
import { formatDate, formatMoney } from "../utils/formatters";
import { CategoryBadge, Empty, PlatformIcon } from "../components/Common";

export default function PlatformsPage({ items, onAdd, onDelete, onCheckIn }) {
  const [category, setCategory] = useState("all");
  const filtered =
    category === "all"
      ? items
      : items.filter((item) => (item.category || "freelance") === category);
  return (
    <main className="page">
      <div className="page-top">
        <div>
          <h1>Platform penghasilan</h1>
          <p>Kelola semua sumber penghasilanmu di satu tempat.</p>
        </div>
        <button className="primary" onClick={onAdd}>
          <Plus />
          Tambah platform
        </button>
      </div>
      {items.length ? (
        <>
          <div className="category-filter">
            <button
              className={category === "all" ? "active" : ""}
              onClick={() => setCategory("all")}
            >
              Semua <b>{items.length}</b>
            </button>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <button
                className={category === key ? "active" : ""}
                onClick={() => setCategory(key)}
                key={key}
              >
                {label}{" "}
                <b>
                  {
                    items.filter(
                      (item) => (item.category || "freelance") === key,
                    ).length
                  }
                </b>
              </button>
            ))}
          </div>
          {filtered.length ? (
            <div className="cards-grid">
              {filtered.map((item) => (
                <article className="platform-card" key={item.id}>
                  <div className="card-head">
                    <PlatformIcon item={item} />
                    <button>
                      <MoreHorizontal />
                    </button>
                  </div>
                  <h3>{item.name}</h3>
                  <div className="platform-meta">
                    <CategoryBadge category={item.category} />
                    <span className="currency-pill">{item.currency}</span>
                  </div>
                  <div className="card-balance">
                    <small>SALDO TERKINI</small>
                    <strong>{formatMoney(item.balance, item.currency)}</strong>
                  </div>
                  <div className="income-expense">
                    <div>
                      <span>Pemasukan</span>
                      <b className="income">
                        +{formatMoney(item.income, item.currency)}
                      </b>
                    </div>
                    <div>
                      <span>Pengeluaran</span>
                      <b className="expense">
                        −{formatMoney(item.expense, item.currency)}
                      </b>
                    </div>
                  </div>
                  <div className="checkin-card-action">
                    <button
                      className={item.checked_in_today ? "checked" : ""}
                      disabled={item.check_in_loading}
                      onClick={() => onCheckIn(item.id)}
                    >
                      {item.checked_in_today ? (
                        <CircleCheckBig size={18} />
                      ) : (
                        <Clock3 size={18} />
                      )}
                      <span>
                        <b>
                          {item.checked_in_today
                            ? "Sudah check-in hari ini"
                            : "Belum check-in hari ini"}
                        </b>
                        <small>
                          {item.checked_in_today
                            ? "Klik untuk membatalkan"
                            : item.last_check_in_date
                              ? `Terakhir ${formatDate(item.last_check_in_date)}`
                              : "Belum pernah check-in"}
                        </small>
                      </span>
                    </button>
                  </div>
                  <button
                    className="delete-link"
                    onClick={() => onDelete(item.id)}
                  >
                    <Trash2 size={15} /> Hapus platform
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="panel category-empty">
              <p>
                Belum ada platform dalam kategori {CATEGORY_LABELS[category]}.
              </p>
              <button className="secondary" onClick={onAdd}>
                <Plus size={16} />
                Tambah platform
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="panel large-empty">
          <Empty
            icon={BriefcaseBusiness}
            title="Mulai dengan platform pertamamu"
            text="Tambahkan platform freelance, survei online, atau research yang Anda gunakan."
            action="Tambah platform"
            onClick={onAdd}
          />
        </div>
      )}
    </main>
  );
}
