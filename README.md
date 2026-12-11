# OtoPartID – Fullstack (Bab 9: NestJS Dasar + MVC)

Muhammad Fauzan Bahri · 103022400011 · SE4804

OtoPartID adalah aplikasi katalog dan pembanding harga sparepart kendaraan.
Pada tahap ini ditambahkan backend NestJS yang mengelola data utama **Sparepart**,
lalu disambungkan ke frontend React.

## Struktur repository

```
backend/    API NestJS (port 3000)
frontend/   Aplikasi React + Vite (port 5173)
```

## Menjalankan

Buka dua terminal.

```bash
# Terminal 1 - backend
cd backend
npm install
npm run start:dev

# Terminal 2 - frontend
cd frontend
npm install
npm run dev
```

Buka http://localhost:5173. Frontend memanggil backend di http://localhost:3000
(alamat bisa diubah lewat `VITE_API_URL`, lihat `frontend/.env.example`).

## Entity Sparepart

| Field | Tipe | Keterangan |
|---|---|---|
| `id` | number | dibuat otomatis oleh service |
| `nama` | string | nama sparepart |
| `merek` | string | merek sparepart |
| `kategori` | string | salah satu kategori yang diizinkan |
| `kendaraan` | string | kendaraan yang cocok |
| `harga` | number | harga dalam rupiah |
| `toko` | string | nama toko penjual |
| `tersedia` | boolean | status stok |
| `dibuatPada` | string (tanggal ISO) | waktu data dibuat |

## Endpoint

| Method | URL | Fungsi |
|---|---|---|
| GET | `/spareparts` | Ambil semua sparepart |
| GET | `/spareparts/:id` | Ambil satu sparepart |
| POST | `/spareparts` | Tambah sparepart |
| PATCH | `/spareparts/:id` | Ubah sebagian data sparepart |
| DELETE | `/spareparts/:id` | Hapus sparepart |

## Struktur MVC di backend

| Bagian | File | Peran |
|---|---|---|
| Model | `entities/sparepart.entity.ts`, `dto/*.ts` | Bentuk data dan aturan validasi |
| Controller | `spareparts.controller.ts` | Menerima request HTTP dan memanggil service |
| Service | `spareparts.service.ts` | Logika CRUD dengan array di memori |
| View | Frontend React | Menampilkan data ke pengguna |

Controller memanggil service lewat dependency injection (`constructor(private readonly sparepartsService: SparepartsService)`),
tidak membuat instance sendiri.

## Validasi (class-validator)

`ValidationPipe` diaktifkan global di `main.ts` (`whitelist`, `forbidNonWhitelisted`, `transform`).

- `nama`: `@IsString`, `@MinLength(3)`, `@MaxLength(100)`
- `merek`, `kendaraan`, `toko`: `@IsString`, `@IsNotEmpty`
- `kategori`: `@IsIn([...])`
- `harga`: `@IsInt`, `@Min(1)`
- `tersedia`: `@IsOptional`, `@IsBoolean`

DTO update memakai `PartialType(CreateSparepartDto)` sehingga semua field opsional.

## Penanganan error

- `NotFoundException` (404): id sparepart tidak ditemukan pada GET, PATCH, DELETE
- `ConflictException` (409): sparepart dengan nama, merek, dan toko yang sama sudah ada (saat POST dan PATCH)
- `400 Bad Request`: validasi DTO gagal atau `id` bukan angka (`ParseIntPipe`)

## Pengujian dengan REST Client

File `backend/requests.http` berisi request untuk semua method beserta skenario error
(404, 409, 400). Buka di VS Code dengan ekstensi **REST Client**, lalu klik *Send Request*.

## Alur di frontend

- **Lihat data:** `GET /spareparts` saat halaman dibuka (ada kondisi loading dan error + tombol Coba Lagi)
- **Tambah data:** form "Tambah sparepart" memanggil `POST`
- **Ubah data:** tombol **Ubah** di kartu mengisi form, lalu **Simpan perubahan** memanggil `PATCH`
- **Hapus data:** tombol **Hapus** di kartu memanggil `DELETE`

Pesan error dari backend (validasi dan duplikat) ditampilkan langsung di form.
Semua pemanggilan API ada di `frontend/src/services/api.js`.

Catatan: data tersimpan di memori backend, jadi kembali ke data awal setiap server di-restart.
