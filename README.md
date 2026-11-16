## MyMood 🎭
MyMood adalah aplikasi pencatat emosi harian (daily mood tracker) sederhana berbasis React Native. Aplikasi ini dirancang untuk membantu pengguna melacak suasana hati setiap hari, menuliskan catatan singkat, serta melihat statistik dan riwayat perubahan emosi secara interaktif.

## 👤 Identitas Pembuat
- **Nama:** BRYAN STEVENSON LEONARDO
- **NIM:** 253303620006
- **Program Studi:** Sistem Informasi

## ✨ Fitur Utama
- **Pemilihan Mood Interaktif:** Tersedia 5 pilihan suasana hati (Happy 😊, Neutral 😐, Sad 😢, Angry 😠, Tired 😴) lengkap dengan indikator warna khusus.
- **Pesan Motivasi Dinamis:** Menampilkan kutipan atau pesan penyemangat secara otomatis sesuai dengan mood yang dipilih (Conditional Rendering).
- **Catatan Harian Singkat:** Kolom input catatan dengan batas maksimal 100 karakter serta penghitung sisa karakter secara real-time.
- **Penghitung Jurnal (Entry Counter):** Menampilkan total hari/catatan emosi yang telah berhasil disimpan.
- **Statistik Mood:** Visualisasi persentase untuk setiap kategori mood menggunakan progress bar dinamis.
- **Riwayat Mood (History List):** Daftar riwayat catatan sebelumnya yang dilengkapi dengan tanggal dan waktu pembuatan.
- **Mode Gelap & Terang (Dark/Light Mode):** Tombol pengubah tema tampilan untuk kenyamanan mata pengguna.
- **Reset Data:** Opsi untuk menghapus seluruh riwayat dan mengembalikan penghitung ke awal.

## 🛠️ Teknologi & Konsep yang Digunakan
- **React Native (Core Components):** View, Text, TextInput, TouchableOpacity, FlatList, ScrollView, SafeAreaView, StatusBar
- **React Hooks (useState):** Pengelolaan berbagai tipe state (Object, String, Number, Array, dan Boolean).
- **Event Handling:** Pemisahan fungsi handler (handleSubmitMood, handleResetAll, handleToggleTheme) agar kode bersih dan mudah dikelola.
- **Conditional Rendering:** Menggunakan operator logika && dan ternary untuk menampilkan pesan, tombol reset, statistik, dan riwayat hanya saat kondisi terpenuhi.
- **StyleSheet API:** Penataan gaya (styling) yang terpisah dan mendukung tema dinamis.
