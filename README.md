# Rencana Pengembangan Website Tes Psikologi Online (MindMetrix / Psikotes)

## 1. Deskripsi Proyek
Website ini bertujuan untuk menyediakan platform tes psikologi online untuk keperluan Tugas Akhir. Website akan mencakup fitur pengerjaan tes, penilaian otomatis, dan panel admin.

## 2. Fitur Utama

### A. Sisi Pengguna (User)
1.  **Halaman Utama (Landing Page):** Penjelasan singkat dan tombol "Mulai Tes".
2.  **Registrasi/Login Sederhana:** Identitas pengguna (Nama, Usia, Email/NIM) sebelum tes.
3.  **Halaman Tes:**
    *   Tampilan soal interaktif (satu per satu atau list).
    *   Indikator progres.
    *   Penyimpanan jawaban sementara.
4.  **Halaman Hasil:**
    *   Skor otomatis.
    *   Interpretasi hasil (Deskripsi kepribadian/hasil tes).
    *   Opsi cetak/simpan hasil (PDF atau screenshot).

### B. Sisi Admin (Dashboard)
1.  **Manajemen Soal:** Tambah, Edit, Hapus soal tes.
2.  **Data Pengguna:** Melihat daftar pengguna yang telah tes.
3.  **Laporan Hasil:** Melihat detail jawaban dan skor pengguna.

## 3. Teknologi
*   **Frontend:** HTML5, CSS3 (Modern/Glassmorphism), JavaScript (Vanilla).
*   **Data:** LocalStorage (Simulasi Database untuk Front-end) atau JSON file. Struktur siap untuk integrasi Backend (PHP/Node.js) nantinya.

## 4. Struktur File
```
/
├── index.html          # Halaman Utama & Container Aplikasi (SPA Concept)
├── assets/
│   ├── css/
│   │   └── style.css   # Styling utama
│   ├── js/
│   │   ├── app.js      # Logika aplikasi (Routing sederhana, Event handling)
│   │   ├── data.js     # Mock Data (Soal, Admin dummy credentials)
│   │   └── logic.js    # Logika perhitungan skor
└── README.md           # Dokumentasi ini
```

## 5. Timeline
1.  Setup Struktur & Desain Dasar (UI).
2.  Implementasi Logika Tes (Jawab soal).
3.  Implementasi Kalkulasi Hasil.
4.  Pembuatan Dashboard Admin.
5.  Finishing & Testing.
