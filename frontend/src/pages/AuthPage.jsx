import { useState } from "react";
import { apiRequest } from "../services/api";
import { Field, Logo } from "../components/Common";

export default function AuthPage({ onAuth }) {
  const [register, setRegister] = useState(false),
    [loading, setLoading] = useState(false),
    [error, setError] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      onAuth(
        await apiRequest(register ? "/register" : "/login", {
          method: "POST",
          body: JSON.stringify(
            Object.fromEntries(new FormData(event.currentTarget)),
          ),
        }),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="brand light">
          <Logo /> Saldo<span>Freelance</span>
        </div>
        <div className="art-copy">
          <span className="eyebrow">KEUANGAN FREELANCE, LEBIH TENANG</span>
          <h1>Satu tempat untuk semua hasil kerja kerasmu.</h1>
          <p>
            Pantau pendapatan dari berbagai platform dan pahami arus kasmu tanpa
            spreadsheet yang rumit.
          </p>
          <div className="quote">
            “Sekarang saya tahu persis ke mana uang saya pergi—dan seberapa
            dekat saya dengan target berikutnya.”
            <small>— Nadia, Desainer Lepas</small>
          </div>
        </div>
        <div className="orb one" />
        <div className="orb two" />
      </div>
      <main className="auth-main">
        <div className="mobile-brand">
          <Logo /> SaldoFreelance
        </div>
        <form className="auth-card" onSubmit={submit}>
          <span className="eyebrow purple">
            {register ? "MULAI PERJALANANMU" : "SELAMAT DATANG KEMBALI"}
          </span>
          <h2>{register ? "Buat akun baru" : "Masuk ke akunmu"}</h2>
          <p>
            {register
              ? "Kelola penghasilan freelance dengan lebih teratur."
              : "Lanjutkan mengelola penghasilanmu hari ini."}
          </p>
          {register && (
            <Field label="Nama lengkap" name="name" placeholder="Nama Anda" />
          )}
          <Field
            label="Alamat email"
            name="email"
            type="email"
            placeholder="nama@email.com"
          />
          <Field
            label="Kata sandi"
            name="password"
            type="password"
            placeholder="Minimal 8 karakter"
          />
          {register && (
            <Field
              label="Konfirmasi kata sandi"
              name="password_confirmation"
              type="password"
              placeholder="Ulangi kata sandi"
            />
          )}
          {error && <div className="error">{error}</div>}
          <button className="primary full" disabled={loading}>
            {loading ? "Memproses..." : register ? "Buat akun" : "Masuk"}
          </button>
          <div className="divider">
            <span>atau</span>
          </div>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setRegister(!register);
              setError("");
            }}
          >
            {register
              ? "Sudah punya akun? Masuk"
              : "Belum punya akun? Daftar gratis"}
          </button>
        </form>
      </main>
    </div>
  );
}
