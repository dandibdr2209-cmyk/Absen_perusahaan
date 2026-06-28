# AbsenKita - Sistem Absensi & Struk Harian Perusahaan (Tanpa Database)

AbsenKita adalah aplikasi web pencatatan absensi harian karyawan perusahaan yang berjalan sepenuhnya di sisi klien (client-side). Aplikasi ini dirancang **tanpa menggunakan database server**, melainkan mengandalkan teknologi `localStorage` browser untuk menyimpan data secara lokal dan persisten.

Fitur utama dari aplikasi ini adalah kemampuan untuk melacak siapa saja karyawan yang belum absen pada hari ini, merangkum statistik kehadiran harian, serta mengeluarkan **Struk Kehadiran Harian** (layaknya struk fisik kertas termal) yang dapat dicetak langsung ke printer/PDF atau diunduh sebagai file teks (`.txt`).

---

## 🌟 Fitur Utama

1. **Dashboard Statistik Real-time**:
   - Menampilkan total karyawan terdaftar, jumlah hadir, sakit/izin, dan karyawan yang belum absen hari ini.
   - Rasio persentase kehadiran hari ini dalam bentuk radial progress bar yang dinamis.
   - Daftar cepat karyawan yang belum absen hari ini dengan opsi pencatatan cepat (*Quick Action*).

2. **Pencatatan Absensi Karyawan**:
   - Formulir pencatatan absensi yang secara dinamis menyaring karyawan yang belum melakukan absensi.
   - Pilihan status kehadiran: **Hadir**, **Sakit**, **Izin**, atau **Alpa** (Tanpa Keterangan).
   - Catatan/keterangan tambahan (misalnya: alasan sakit atau izin).

3. **Log Kehadiran Hari Ini**:
   - Riwayat log terperinci dari kehadiran yang dicatat pada hari ini lengkap dengan jam masuk.
   - Fitur pencarian cepat berdasarkan nama, NIP, atau jabatan.
   - Opsi untuk menghapus catatan log tertentu jika terjadi kesalahan input (*anti-human error*).
   - Opsi me-reset seluruh log hari ini untuk memulai ulang hari absensi.

4. **Manajemen Karyawan (CRUD)**:
   - Menambah karyawan baru dengan menyertakan Nomor Induk Pegawai (NIP), Nama, dan Jabatan.
   - Mengedit data karyawan yang sudah terdaftar.
   - Menghapus data karyawan secara permanen (otomatis menghapus log absensi masa lalu terkait).
   - *Auto-seeded* data mock (5 karyawan default) saat aplikasi pertama kali dibuka agar langsung siap dicoba.

5. **Sistem Pengeluaran Struk Harian**:
   - Visualisasi struk harian bergaya kertas termal kasir lengkap dengan pembagi garis putus-putus, barcode estetis, dan tipografi monospace.
   - Menyajikan informasi rangkuman kehadiran, daftar karyawan yang **Belum Absen** pada tanggal tersebut, serta **Output Keseluruhan** (log absensi lengkap).
   - Filter tanggal terintegrasi untuk mencetak atau meninjau kembali struk harian tanggal-tanggal sebelumnya.
   - **Cetak Struk**: Terintegrasi dengan sistem dialog cetak browser (`window.print()`). Dioptimalkan dengan CSS media print khusus sehingga yang tercetak hanya visual struknya saja (bersih dari navigasi sidebar dan panel kontrol lainnya).
   - **Unduh File Teks (.txt)**: Menyimpan salinan struk tersebut secara instan sebagai file teks (`.txt`) dengan pemformatan garis ASCII yang rapi.

6. **Cadangan Data (Backup & Restore)**:
   - **Ekspor Data JSON**: Mengunduh seluruh data karyawan dan catatan absensi dalam bentuk satu file JSON terstruktur. Sangat berguna agar data tidak hilang ketika cache browser dibersihkan.
   - **Impor Data JSON**: Memulihkan kembali data karyawan dan absensi dari file cadangan JSON yang sebelumnya diekspor.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur semantik untuk kegunaan dan aksesibilitas yang baik.
- **CSS3 (Modern Vanilla)**: Tata letak Grid & Flexbox, desain modern Slate-Indigo, efek Glassmorphism, variabel CSS, animasi transisi, dan media print query untuk pencetakan dokumen.
- **Javascript (ES6+)**: Logika manajemen data `localStorage`, rendering DOM dinamis, generator struk, pembuat file blob untuk unduhan txt, penanganan jam lokal riil, dan toast pemberitahuan kustom.
- **Google Fonts**: Font *Outfit* untuk antarmuka modern dan *JetBrains Mono* untuk estetika tulisan struk termal.

---

## 🚀 Cara Menjalankan Proyek

Karena proyek ini tidak memerlukan database backend maupun build-step (seperti Node.js/bundler), Anda dapat menjalankannya dengan sangat mudah:

### Metode 1: Buka Langsung (Tanpa Server)
Double-click file `index.html` pada browser modern Anda (Google Chrome, Microsoft Edge, Firefox, Safari, dll.). Aplikasi akan langsung berjalan 100% dan fitur penyimpanan data lokal akan tetap aktif pada browser tersebut.

### Metode 2: Menggunakan Live Server (Direkomendasikan)
Jika Anda menggunakan Visual Studio Code, Anda bisa menggunakan ekstensi **Live Server**:
1. Buka folder `Absensi Perusahaan` di VS Code.
2. Klik tombol **Go Live** di pojok kanan bawah editor.
3. Aplikasi akan berjalan di `http://127.0.0.1:5500/` dengan fitur live reload otomatis ketika ada perubahan kode.

---

## 📝 Format File Ekspor (.json)

File cadangan data yang diekspor menggunakan struktur JSON sederhana berikut:

```json
{
  "version": "1.0",
  "exportDate": "2026-06-22T04:43:07.000Z",
  "employees": [
    {
      "id": "e1",
      "nip": "K-001",
      "name": "Rahmat Yusuf",
      "role": "Manager IT"
    }
  ],
  "attendance": [
    {
      "id": "log_1719000000000_abcde",
      "date": "2026-06-22",
      "time": "08:15",
      "employeeId": "e1",
      "nip": "K-001",
      "name": "Rahmat Yusuf",
      "role": "Manager IT",
      "status": "Hadir",
      "note": "Tepat waktu"
    }
  ]
}
```

---

*Dibuat untuk keperluan tugas perkuliahan / absensi harian perusahaan dengan efisiensi client-side.*
