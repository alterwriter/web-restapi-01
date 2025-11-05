# Workshop Mini REST API Tugas

Website dan REST API sederhana berbasis Node.js + Express untuk mempelajari alur CRUD sekaligus menyediakan playground visual. Aplikasi ini menyajikan daftar tugas (to-do list) lengkap dengan contoh UI, panduan pengujian API, serta dokumen deployment menggunakan Docker dan Docker Compose.

## Fitur Utama

- ✅ **REST API penuh** untuk entitas tugas: `GET`, `POST`, `PUT`, `PATCH`, dan `DELETE`.
- 🖥️ **Halaman web interaktif** yang memanggil API menggunakan `fetch` sehingga kamu dapat melihat respons secara real-time.
- 🧪 **Panduan uji API** memakai `curl` dan Postman/Insomnia agar setiap endpoint mudah diverifikasi.
- 📦 **Dokumentasi deployment** mencakup cara menjalankan secara lokal, build container Docker, dan orkestrasi dengan Docker Compose.

## Struktur Proyek

```
├── public/            # Aset front-end (HTML, CSS, JS)
├── src/
│   └── server.js      # Server Express dan definisi endpoint REST API
├── Dockerfile         # Definisi image produksi Node.js
├── docker-compose.yml # Orkestrasi container
├── package.json       # Dependensi dan script npm
└── README.md
```

## Persiapan

- Node.js 20+ dan npm
- (Opsional) Docker 24+ dan Docker Compose plugin/CLI

Instal dependensi:

```bash
npm install
```

Jalankan server pengembangan:

```bash
npm start
```

Server akan aktif di `http://localhost:3000`. Halaman web dapat diakses langsung di alamat tersebut dan akan memuat data dari REST API internal.

## Dokumentasi REST API

| Metode & Endpoint               | Deskripsi                                    | Body (JSON) contoh                                           |
|---------------------------------|----------------------------------------------|--------------------------------------------------------------|
| `GET /api/health`               | Mengecek status layanan                       | —                                                            |
| `GET /api/tasks`                | Mengambil seluruh tugas                       | —                                                            |
| `GET /api/tasks/:id`            | Mengambil satu tugas berdasarkan ID           | —                                                            |
| `POST /api/tasks`               | Menambah tugas baru                           | `{ "title": "Belajar Docker", "description": "Catatan", "status": "todo" }` |
| `PUT /api/tasks/:id`            | Memperbarui seluruh data tugas                | `{ "title": "Judul Baru", "description": "Update", "status": "done" }`      |
| `PATCH /api/tasks/:id/status`   | Mengganti status tugas secara spesifik        | `{ "status": "in-progress" }`                                  |
| `DELETE /api/tasks/:id`         | Menghapus tugas                               | —                                                            |

> **Catatan:** Field `status` hanya menerima `todo`, `in-progress`, atau `done`.

## Panduan Uji Coba API

Kamu dapat menjalankan pengujian langsung dari terminal maupun menggunakan aplikasi GUI seperti Postman/Insomnia.

### 1. Cek kesehatan API

```bash
curl http://localhost:3000/api/health
```

### 2. Ambil seluruh tugas

```bash
curl http://localhost:3000/api/tasks
```

### 3. Tambah tugas baru

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Belajar Docker","description":"Menulis Dockerfile","status":"in-progress"}'
```

### 4. Perbarui status tugas

```bash
curl -X PATCH http://localhost:3000/api/tasks/<ID_TUGAS>/status \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

Ganti `<ID_TUGAS>` dengan ID yang kamu dapat dari respons `GET /api/tasks` atau dari log UI.

### 5. Hapus tugas

```bash
curl -X DELETE http://localhost:3000/api/tasks/<ID_TUGAS>
```

Untuk Postman/Insomnia, buat koleksi baru dan masukkan endpoint di atas. Jangan lupa set header `Content-Type: application/json` pada request yang mengirimkan body.

## Alur Pengerjaan Website

1. **Bangun API** – Definisikan endpoint pada `src/server.js` dan siapkan data awal.
2. **Sambungkan UI** – `public/app.js` melakukan `fetch` ke endpoint untuk menampilkan dan memanipulasi data.
3. **Uji Alur CRUD** – Gunakan perintah uji coba di atas atau panel Playground pada halaman web untuk memastikan API berjalan.
4. **Siapkan Deployment** – Gunakan Dockerfile/Docker Compose ketika aplikasi sudah stabil.

## Deployment

### Menjalankan dengan Docker

```bash
docker build -t web-restapi-01 .
docker run --rm -p 3000:3000 web-restapi-01
```

### Menjalankan dengan Docker Compose

```bash
docker compose up --build
```

Docker Compose akan menjalankan container dengan variabel `NODE_ENV=production`. Tekan `Ctrl+C` untuk menghentikan.

### Deploy ke Server/Cloud

1. Pastikan server memiliki Docker & Compose.
2. Salin source code (atau artefak image yang sudah di-build) ke server.
3. Jalankan `docker compose up -d` untuk menjalankan sebagai layanan daemon.
4. Konfigurasikan reverse proxy (mis. Nginx atau Traefik) jika ingin domain publik.

## Lisensi

MIT License.
