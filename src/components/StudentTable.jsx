const PRODI_BADGE_MAP = {
  Informatika: 'badge-blue',
  'Sistem Informasi': 'badge-indigo',
  Manajemen: 'badge-emerald',
};

/**
 * Merender tabel daftar data mahasiswa menggunakan fungsi .map()
 * dengan key unik berdasarkan NIM masing-masing mahasiswa.
 */
function StudentTable({ students }) {
  return (
    <section className="table-card" aria-label="Tabel Data Mahasiswa">
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col">NIM</th>
              <th scope="col">Nama Mahasiswa</th>
              <th scope="col">No. Hp</th>
              <th scope="col">Email</th>
              <th scope="col">Alamat</th>
              <th scope="col">Program Studi</th>
              <th scope="col">Tahun Masuk</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.nim}>
                <td>
                  <span className="nim-chip">{student.nim}</span>
                </td>
                <td className="student-name">{student.nama}</td>
                <td className="mono-cell">{student.noHp}</td>
                <td>
                  <a className="email-link" href={`mailto:${student.email}`}>
                    {student.email}
                  </a>
                </td>
                <td>{student.alamat}</td>
                <td>
                  <span
                    className={`prodi-badge ${PRODI_BADGE_MAP[student.prodi] ?? 'badge-slate'}`}
                  >
                    {student.prodi}
                  </span>
                </td>
                <td className="year-cell">{student.tahunMasuk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;
