import { useState } from 'react';
import LiveClock from './components/LiveClock.jsx';
import StudentTable from './components/StudentTable.jsx';

const INITIAL_STUDENTS = [
  {
    nim: '2301001',
    nama: 'Andi Saputra',
    noHp: '081234567801',
    email: 'andi@mail.com',
    alamat: 'Surabaya',
    prodi: 'Informatika',
    tahunMasuk: 2023,
  },
  {
    nim: '2301002',
    nama: 'Budi Santoso',
    noHp: '081234567802',
    email: 'budi@mail.com',
    alamat: 'Malang',
    prodi: 'Sistem Informasi',
    tahunMasuk: 2023,
  },
  {
    nim: '2301003',
    nama: 'Citra Amelia',
    noHp: '081234567803',
    email: 'citra@mail.com',
    alamat: 'Lumajang',
    prodi: 'Informatika',
    tahunMasuk: 2023,
  },
  {
    nim: '2401001',
    nama: 'Dinda Putri',
    noHp: '081234567804',
    email: 'dinda@mail.com',
    alamat: 'Jember',
    prodi: 'Manajemen',
    tahunMasuk: 2024,
  },
  {
    nim: '2401002',
    nama: 'Eko Pratama',
    noHp: '081234567805',
    email: 'eko@mail.com',
    alamat: 'Kediri',
    prodi: 'Informatika',
    tahunMasuk: 2024,
  },
  {
    nim: '2401003',
    nama: 'Fajar Nugroho',
    noHp: '081234567806',
    email: 'fajar@mail.com',
    alamat: 'Sidoarjo',
    prodi: 'Sistem Informasi',
    tahunMasuk: 2024,
  },
];

function App() {
  const [students] = useState(INITIAL_STUDENTS);

  return (
    <div className="page-shell">
      <main className="container">
        <header className="page-header">
          <span className="eyebrow">Academic Portal</span>
          <h1>Student Management</h1>
          <p className="subheader">Daftar Data Mahasiswa</p>
        </header>

        <section className="summary-grid" aria-label="Ringkasan dan Waktu">
          <div className="info-card count-card">
            <div className="info-card-header">
              <span className="info-label">Jumlah Mahasiswa</span>
              <span className="status-pill">Aktif</span>
            </div>
            <div className="count-value">{students.length}</div>
            <div className="count-caption">Total mahasiswa terdaftar pada semester ini</div>
          </div>

          <LiveClock />
        </section>

        <StudentTable students={students} />

        <footer className="page-footer">
          <span>React UI Implementation Practice — Alif Muhammad Hafizh</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
