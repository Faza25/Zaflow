import { useState } from "react";
import {
  BriefcaseBusiness,
  CircleCheckBig,
  Clock3,
  ExternalLink,
  MoreHorizontal,
  Cake,
  Briefcase,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  Wallet,
} from "lucide-react";
import { CATEGORY_LABELS } from "../constants/platforms";
import { formatDate, formatMoney } from "../utils/formatters";
import { CategoryBadge, Empty, PlatformIcon } from "../components/Common";

function SurveyProfileSummary({ platform, onEdit }) {
  const profile = platform.survey_profile || {};
  const hasProfile = Object.keys(profile).length > 0;
  return (
    <div
      className={`survey-profile-summary ${hasProfile ? "" : "empty-profile"}`}
    >
      <div className="survey-profile-heading">
        <div>
          <b>Profil survei</b>
          <small>{hasProfile ? "Data jawaban tersimpan" : "Belum diisi"}</small>
        </div>
        <button onClick={() => onEdit(platform)}>
          <Pencil size={13} />
          {hasProfile ? "Edit" : "Isi profil"}
        </button>
      </div>
      {hasProfile && (
        <div className="survey-profile-facts">
          {profile.birth_date && (
            <span>
              <Cake size={13} />
              <b>Tanggal lahir</b>
              <small>{formatDate(profile.birth_date)}</small>
            </span>
          )}
          {(profile.city || profile.country) && (
            <span>
              <MapPin size={13} />
              <b>Demografi</b>
              <small>
                {[profile.city, profile.country].filter(Boolean).join(", ")}
              </small>
            </span>
          )}
          {(profile.occupation || profile.employment_status) && (
            <span>
              <Briefcase size={13} />
              <b>Pekerjaan</b>
              <small>{profile.occupation || profile.employment_status}</small>
            </span>
          )}
          {profile.income_range && (
            <span>
              <Wallet size={13} />
              <b>Keuangan</b>
              <small>{profile.income_range}</small>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function PlatformsPage({
  items,
  onAdd,
  onDelete,
  onCheckIn,
  onSurveyProfile,
}) {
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
                  {item.category === "survey" && item.website_url && (
                    <a
                      className="platform-website-button"
                      href={item.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buka website
                      <ExternalLink size={14} />
                    </a>
                  )}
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
                  {item.category === "survey" && (
                    <SurveyProfileSummary
                      platform={item}
                      onEdit={onSurveyProfile}
                    />
                  )}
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
