import { formatRupiah } from '../utils/formatRupiah'

function RingkasanSparepart({ daftar }) {
  const total = daftar.length
  const hargaTermurah = total > 0 ? Math.min(...daftar.map((s) => s.harga)) : 0
  const hargaRata =
    total > 0
      ? Math.round(daftar.reduce((jumlah, s) => jumlah + s.harga, 0) / total)
      : 0
  const jumlahKategori = new Set(daftar.map((s) => s.kategori)).size

  const item = [
    { label: 'Total sparepart', nilai: total },
    { label: 'Harga termurah', nilai: total > 0 ? formatRupiah(hargaTermurah) : '-' },
    { label: 'Harga rata-rata', nilai: total > 0 ? formatRupiah(hargaRata) : '-' },
    { label: 'Jumlah kategori', nilai: jumlahKategori },
  ]

  return (
    <section className="ringkasan" aria-label="Ringkasan sparepart">
      {item.map((i) => (
        <div key={i.label} className="ringkasan-item">
          <span className="ringkasan-nilai">{i.nilai}</span>
          <span className="ringkasan-label">{i.label}</span>
        </div>
      ))}
    </section>
  )
}

export default RingkasanSparepart
