import KartuSparepart from './KartuSparepart'

function DaftarSparepart({ daftar, onUbah, onHapus }) {
  return (
    <section className="daftar">
      <h2>Katalog sparepart</h2>

      {/* Conditional rendering: tampilkan pesan jika daftar kosong */}
      {daftar.length === 0 ? (
        <p className="kosong">Belum ada data sparepart</p>
      ) : (
        <div className="daftar-grid">
          {daftar.map((sparepart) => (
            <KartuSparepart
              key={sparepart.id}
              sparepart={sparepart}
              onUbah={onUbah}
              onHapus={onHapus}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default DaftarSparepart
