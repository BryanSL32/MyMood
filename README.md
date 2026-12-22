# MyMood 🎭
Aplikasi pencatat suasana hati (*mood tracker*) harian yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini memungkinkan pengguna memilih emosi harian, menulis catatan singkat, melihat statistik persentase mood, memantau riwayat jurnal, serta mendukung mode gelap/terang (*Dark/Light Mode*).

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama
- **Pemilihan Mood Interaktif:** Menampilkan 5 pilihan suasana hati (`Happy`, `Neutral`, `Sad`, `Angry`, `Tired`) dengan emoji, warna unik, dan animasi skala (`transform: [{ scale: 1.08 }]`) saat dipilih.
- **Pesan Khusus (*Conditional Rendering*):** Menampilkan kutipan penyemangat secara otomatis berdasarkan mood yang sedang dipilih.
- **Catatan Singkat dengan Penghitung Karakter:** Input catatan (`TextInput`) dengan batas maksimal **100 karakter** lengkap dengan indikator sisa karakter secara *real-time*.
- **Counter Total Jurnal:** Kartu ringkasan yang menampilkan jumlah total entri jurnal mood yang telah disimpan (`entryCount`).
- **Dark Mode Toggle:** Tombol pengubah tema (☀️ / 🌙) yang mengganti skema warna aplikasi secara dinamis antara *Light Mode* dan *Dark Mode*.
- **Statistik Mood:** Menampilkan *progress bar* persentase untuk setiap kategori mood (hanya tampil jika sudah ada data yang tersimpan).
- **Riwayat Mood (`FlatList`):** Menampilkan daftar catatan mood yang telah disimpan lengkap dengan emoji, label, catatan, serta tanggal dan waktu penyimpanan.
- **Reset Data:** Tombol **"Reset Semua Data"** yang hanya muncul jika terdapat entri (`entryCount > 0`) untuk mengembalikan semua state ke kondisi awal.

## Tampilan / Identitas

- **Nama:** Bryan Stevenson Leonardo
- **NIM:** 253303620006
- **Program Studi:** Sistem Information
- **Email:** bryanstevensonleonardo@unprimdn.ac.id

## Teknologi yang Digunakan

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- JavaScript

## Struktur Folder

```text
MyMood/
├── .expo/
├── assets/
├── node_modules/
├── .gitignore
├── AGENTS.md
├── App.js
├── app.json
├── index.js
├── LICENSE
├── package-lock.json
└── package.json
```

## Cara Menjalankan Proyek

1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/BryanSL32/MyMood.git]
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd MyMood
   ```

3. **Instal dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server Expo**
   ```bash
   npx expo start
   ```

5. **Buka aplikasi**
   - Pindai kode QR menggunakan aplikasi **Expo Go** di perangkat Android atau iOS.
   - Atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS, dan `w` untuk menjalankan di browser web.

## Refleksi

Selama mengerjakan proyek MyMood ini, saya belajar banyak mengenai penerapan `useState` dengan berbagai tipe data (objek, string, angka, array, dan boolean) serta bagaimana cara melakukan *conditional rendering* agar tampilan aplikasi menjadi lebih dinamis. Tantangan utama yang saya hadapi adalah mengatur perubahan tema gelap/terang (*Dark/Light Mode*) agar seluruh komponen termasuk `TextInput`, kartu riwayat, dan tombol ikut berubah warna secara konsisten, serta menyesuaikan *layout* `FlatList` di dalam `ScrollView` agar tidak terjadi error *scrolling*.

Dari kendala tersebut, saya memahami pentingnya memisahkan *event handler* seperti `handleSubmitMood`, `handleResetAll`, dan `handleToggleTheme` agar logika kode lebih terstruktur dan mudah dibaca dibandingkan menggunakan fungsi *inline*. Selain itu, pengalaman ini juga membuat saya lebih teliti dalam mengelola alur penyimpanan data sementara di *state* serta menata file `README.md` yang informatif di repositori GitHub.

## Pertanyaan untuk Dosen

1. Pada aplikasi **MyMood** saat ini, riwayat jurnal masih tersimpan di dalam *state* sehingga datanya hilang saat aplikasi ditutup. Apakah di pertemuan selanjutnya kita akan mempelajari cara menyimpan data secara permanen di perangkat (misalnya dengan `AsyncStorage`), atau ada pendekatan lain yang disarankan?
2. Di dalam proyek ini saya menempatkan `FlatList` di dalam `ScrollView` dengan menambahkan `scrollEnabled={false}`. Untuk aplikasi produksi dengan data riwayat yang sangat banyak, apakah sebaiknya seluruh halaman dijadikan satu `FlatList` dengan `ListHeaderComponent` agar performanya lebih optimal?

## Screenshot dari Handphone
<img width="280" alt="tp10 4 (1)" src="https://github.com/user-attachments/assets/cb595948-6255-480a-a379-ba02a9c80b71" />
<img width="280" alt="tp10 3 (1)" src="https://github.com/user-attachments/assets/2100cdd3-ad3c-446c-b22e-a6d99fdb0a12" />
<img width="280" alt="tp10 2 (1)" src="https://github.com/user-attachments/assets/992a6a2b-57f4-4fde-b3f4-3d4ffd887f3b" />
<img width="280" alt="tp10 1 (1)" src="https://github.com/user-attachments/assets/830eb7ea-1b1a-4233-9c60-4cc089ddbbed" />
<img width="280" alt="tp10 (1)" src="https://github.com/user-attachments/assets/9e9873f5-b457-41d6-8fff-f047368c4e5e" />
