# Student Management — React UI Implementation Practice

Aplikasi web sederhana berbasis ReactJS untuk menampilkan daftar data mahasiswa menggunakan `useState`, `useEffect`, dan `.map()`.

## Fitur Utama

- **Daftar Data Mahasiswa (`useState` + `.map()`)**:
  - Menampilkan 6 data mahasiswa dalam bentuk tabel dengan kolom: `NIM`, `Nama Mahasiswa`, `No. Hp`, `Email`, `Alamat`, `Program Studi`, dan `Tahun Masuk`.
  - Menggunakan `key` unik (`student.nim`) pada setiap baris hasil looping.
- **Informasi Jumlah Mahasiswa**:
  - Menampilkan total jumlah mahasiswa secara dinamis dari state.
- **Jam Digital Live (`useEffect` + `setInterval` + `clearInterval`)**:
  - Menampilkan tanggal dan waktu terkini yang diperbarui setiap 1 detik serta membersihkan interval saat komponen di-unmount.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```
