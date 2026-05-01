# 🌸 Layak Beli? (Should I Buy It?)

Aplikasi analisis keuangan sederhana berbasis web untuk membantumu memutuskan apakah sebuah barang layak dibeli berdasarkan logika finansial, bukan sekadar impuls perasaan.

> **Made by:** Bunga Rahmawati Putri Yusuf sebagai tugas percobaan

---

## ✨ Fitur Utama

*   **Analisis Logika vs Impuls:** Menghitung skor kelayakan (0-100) berdasarkan rasio penghasilan, kategori barang, dan tes psikologi singkat.
*   **Profil Adaptif:** Logika perhitungan yang menyesuaikan antara **Pelajar** (fokus pada uang saku) dan **Pekerja** (fokus pada gaji & dana darurat).
*   **Visualisasi Menarik:** 
    *   **Breakdown Keuangan:** Detail anggaran untuk tiap kategori.
    *   **Timeline Nabung:** Visualisasi berapa bulan kamu harus menabung untuk membeli barang tersebut secara sehat.
    *   **Perbandingan (Opportunity Cost):** Menunjukkan berapa banyak barang kebutuhan lain (seperti mie instan atau kopi) yang setara dengan harga barang tersebut.
*   **Sistem Akun & Histori:** Mendukung pendaftaran user untuk menyimpan rekam jejak analisis (Local Storage).
*   **Mode Tamu:** Tetap bisa melakukan analisis tanpa harus mendaftar.
*   **Desain Estetik:** Tema *floral* yang lembut dengan animasi kelopak bunga jatuh dan efek konfeti saat skor analisis tinggi.

---

## 🛠️ Teknologi yang Digunakan

*   **HTML5:** Struktur aplikasi dan elemen multimedia.
*   **CSS3:** Desain responsif, variabel CSS, dan animasi *keyframe*.
*   **Vanilla JavaScript:** Logika perhitungan, manajemen state, dan manipulasi DOM (tanpa framework eksternal).
*   **Local Storage:** Untuk menyimpan data pengguna dan histori analisis secara lokal di browser.

---

## 🚀 Cara Menjalankan

1.  Unduh ketiga file utama: `index.html`, `style.css`, dan `script.js`.
2.  Pastikan semua file berada dalam satu folder yang sama.
3.  Buka file `index.html` menggunakan browser favoritmu (Chrome, Edge, Safari, dll).
4.  Selesai! Aplikasi siap digunakan.

---

## 💡 Cara Kerja Skor

Aplikasi menggunakan algoritma sederhana untuk menentukan kelayakan:
*   **Rasio Harga/Pendapatan:** Semakin besar persentase harga barang terhadap pendapatan, skor akan menurun.
*   **Kategori Barang:** Barang investasi mendapatkan bonus skor, sementara barang keinginan (wants) lebih ketat.
*   **Dana Darurat:** Memeriksa apakah tabunganmu sudah mencukupi batas aman (1-3 kali pendapatan).
*   **Tes Impuls:** Jawaban pada kuis singkat akan mempengaruhi skor akhir secara signifikan.

---

## 🌸 Pesan Pembuat
*"Jangan biarkan diskon menipumu, biarkan logika menuntunmu. Happy budgeting!"*
