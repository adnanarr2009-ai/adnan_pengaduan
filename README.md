# Adnan - Sistem Aspirasi Sekolah

Aplikasi web untuk mengelola aspirasi/laporan dari siswa menggunakan Next.js + Prisma + SQLite.

## Cara Pindah ke Laptop Baru

### Yang perlu ikut dicopy:
- ✅ Semua file & folder **kecuali** `node_modules` dan `.next`
- ✅ File **`prisma/dev.db`** (database SQLite — wajib ikut!)
- ✅ File **`.env`** (bikin manual kalau tidak ada, isi seperti di bawah)

### Langkah setup di laptop baru:

**1. Pastikan sudah install Node.js** (https://nodejs.org, minimal v18)

**2. Buka terminal di folder project, lalu jalankan:**

```bash
npm run setup
```

Perintah ini otomatis:
- Install semua dependencies (`node_modules`)
- Generate Prisma Client
- Jalankan database migration
- Isi data awal (seed)

**3. Jalankan aplikasi:**

```bash
npm run dev
```

Buka browser di: **http://localhost:3000**

---

### Kalau file `.env` hilang, buat file `.env` baru isinya:

```
DATABASE_URL="file:./dev.db"
```

---

### Kalau mau mulai dengan database bersih (tanpa data lama):
Hapus file `prisma/dev.db` dulu, lalu jalankan:

```bash
npm run setup
```

---

## Tech Stack

- **Next.js 16** — Framework React
- **Prisma** — ORM database
- **SQLite** — Database (file-based, tidak perlu install server)
- **Recharts** — Grafik & chart
- **Lucide React** — Icons
