# SaldoFreelance

Aplikasi web privat untuk mencatat pemasukan dan pengeluaran freelancer dari berbagai platform. Frontend menggunakan React + Vite, backend menggunakan Laravel + Sanctum, dan data disimpan di MySQL.

## Fitur

- Daftar, login, logout, dan pengaturan profil
- CRUD platform dengan kategori Freelance, Survei Online, Research, atau Lainnya dan mata uang masing-masing
- Check-in harian untuk setiap platform dengan progres dan riwayat check-in terakhir
- Profil demografi khusus platform survei (tanggal lahir, lokasi, pekerjaan, pendidikan, keuangan, dan catatan)
- Tombol akses langsung ke website setiap platform survei
- Pemasukan dan pengeluaran dengan riwayat serta filter
- Dashboard saldo, total pemasukan, pengeluaran, dan saldo per platform
- Statistik pendapatan 12 bulan, perbandingan bulanan, serta kontribusi platform dan kategori
- Kalkulator kurs dengan cache harian dan fallback offline
- Antarmuka responsif untuk desktop dan ponsel
- Isolasi data: setiap query platform/transaksi dibatasi ke pemilik token

## Menjalankan secara lokal

Prasyarat: PHP 8.2+, Composer, Node.js 20+, dan MySQL 8+.

1. Buat database MySQL:

   ```sql
   CREATE DATABASE saldo_freelance CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. Siapkan backend:

   ```powershell
   cd backend
   # Sesuaikan DB_USERNAME dan DB_PASSWORD pada file .env yang sudah tersedia
   php artisan key:generate
   php artisan migrate
   php artisan serve --host=127.0.0.1 --port=8000
   ```

3. Pada terminal lain, jalankan frontend:

   ```powershell
   cd frontend
   Copy-Item .env.example .env
   npm install
   npm run dev -- --host 127.0.0.1
   ```

4. Buka `http://127.0.0.1:5173`, daftar akun, lalu tambahkan platform pertama.

## Akses melalui LAN

Ganti `127.0.0.1` pada kedua perintah `--host` dengan alamat IP LAN server (misalnya `192.168.1.10`). Ubah `VITE_API_URL` di `frontend/.env` ke IP backend tersebut dan tambahkan URL frontend pada `FRONTEND_URLS` di `backend/.env`. Pastikan firewall hanya mengizinkan subnet LAN dan jangan lakukan port-forward pada router.

## Pengujian dan build

```powershell
cd backend
php artisan test

cd ..\frontend
npm run build
```
