import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { PLATFORM_COLORS } from "../constants/platforms";
import { Field } from "./Common";

function Modal({ title, subtitle, close, children, wide = false }) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && close()}
    >
      <div className={`modal ${wide ? "modal-wide" : ""}`}>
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

export function SurveyProfileModal({ platform, close, save }) {
  const profile = platform.survey_profile || {};
  return (
    <Modal
      title={`Profil survei · ${platform.name}`}
      subtitle="Simpan jawaban profil yang biasa digunakan pada platform ini agar mudah diingat."
      close={close}
      wide
    >
      <div className="privacy-note">
        Data ini bersifat pribadi dan hanya terlihat di akun Anda.
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save(Object.fromEntries(new FormData(event.currentTarget)));
        }}
      >
        <Field
          required={false}
          label="Alamat website platform"
          name="website_url"
          type="url"
          placeholder="https://contoh-platform.com"
          defaultValue={platform.website_url || ""}
        />
        <div className="profile-form-grid">
          <Field
            required={false}
            label="Tanggal lahir"
            name="birth_date"
            type="date"
            defaultValue={profile.birth_date || ""}
          />
          <label className="field">
            <span>Jenis kelamin</span>
            <select name="gender" defaultValue={profile.gender || ""}>
              <option value="">Pilih</option>
              <option>Pria</option>
              <option>Wanita</option>
              <option>Non-biner</option>
              <option>Tidak ingin menjawab</option>
            </select>
          </label>
          <Field
            required={false}
            label="Negara"
            name="country"
            placeholder="Contoh: Indonesia"
            defaultValue={profile.country || ""}
          />
          <Field
            required={false}
            label="Kota / wilayah"
            name="city"
            placeholder="Contoh: Jakarta"
            defaultValue={profile.city || ""}
          />
          <label className="field">
            <span>Status pernikahan</span>
            <select
              name="marital_status"
              defaultValue={profile.marital_status || ""}
            >
              <option value="">Pilih</option>
              <option>Belum menikah</option>
              <option>Menikah</option>
              <option>Cerai</option>
              <option>Duda / Janda</option>
            </select>
          </label>
          <label className="field">
            <span>Pendidikan terakhir</span>
            <select name="education" defaultValue={profile.education || ""}>
              <option value="">Pilih</option>
              <option>SMP atau sederajat</option>
              <option>SMA / SMK</option>
              <option>Diploma</option>
              <option>Sarjana (S1)</option>
              <option>Magister (S2)</option>
              <option>Doktor (S3)</option>
            </select>
          </label>
          <Field
            required={false}
            label="Pekerjaan"
            name="occupation"
            placeholder="Contoh: Desainer grafis"
            defaultValue={profile.occupation || ""}
          />
          <label className="field">
            <span>Status pekerjaan</span>
            <select
              name="employment_status"
              defaultValue={profile.employment_status || ""}
            >
              <option value="">Pilih</option>
              <option>Pekerja penuh waktu</option>
              <option>Pekerja paruh waktu</option>
              <option>Freelancer</option>
              <option>Wiraswasta</option>
              <option>Pelajar / Mahasiswa</option>
              <option>Tidak bekerja</option>
            </select>
          </label>
          <Field
            required={false}
            label="Rentang pendapatan"
            name="income_range"
            placeholder="Contoh: Rp5–10 juta / bulan"
            defaultValue={profile.income_range || ""}
          />
          <Field
            required={false}
            label="Jumlah anggota rumah tangga"
            name="household_size"
            type="number"
            min="1"
            max="99"
            defaultValue={profile.household_size || ""}
          />
        </div>
        <label className="field">
          <span>Catatan tambahan</span>
          <textarea
            name="notes"
            rows="3"
            maxLength="1000"
            placeholder="Preferensi, kepemilikan kendaraan, perangkat, atau data lain yang sering ditanyakan..."
            defaultValue={profile.notes || ""}
          />
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Batal
          </button>
          <button className="primary">Simpan profil survei</button>
        </div>
      </form>
    </Modal>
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
