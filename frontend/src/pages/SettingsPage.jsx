import { apiRequest } from "../services/api";
import { Field } from "../components/Common";

export default function SettingsPage({ user, token, onSaved }) {
  const submit = async (event) => {
    event.preventDefault();
    try {
      await apiRequest(
        "/profile",
        {
          method: "PUT",
          body: JSON.stringify(
            Object.fromEntries(new FormData(event.currentTarget)),
          ),
        },
        token,
      );
      onSaved({ type: "success", message: "Profil berhasil diperbarui." });
    } catch (error) {
      onSaved({ type: "error", message: error.message });
    }
  };
  return (
    <main className="page narrow">
      <div className="page-top">
        <div>
          <h1>Pengaturan akun</h1>
          <p>Perbarui informasi profil dan keamanan akunmu.</p>
        </div>
      </div>
      <form className="panel settings-form" onSubmit={submit}>
        <div className="profile-heading">
          <div className="avatar big">{user.name?.[0]}</div>
          <div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        </div>
        <Field label="Nama lengkap" name="name" defaultValue={user.name} />
        <Field
          label="Alamat email"
          name="email"
          type="email"
          defaultValue={user.email}
        />
        <hr />
        <h3>Ubah kata sandi</h3>
        <p>Kosongkan jika tidak ingin mengganti kata sandi.</p>
        <Field
          required={false}
          label="Kata sandi baru"
          name="password"
          type="password"
          placeholder="Minimal 8 karakter"
        />
        <Field
          required={false}
          label="Konfirmasi kata sandi"
          name="password_confirmation"
          type="password"
          placeholder="Ulangi kata sandi"
        />
        <button className="primary">Simpan perubahan</button>
      </form>
    </main>
  );
}
