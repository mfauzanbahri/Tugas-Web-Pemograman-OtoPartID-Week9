import { useEffect, useState } from 'react'

const formAwal = {
  nama: '',
  merek: '',
  kategori: 'Mesin',
  kendaraan: '',
  harga: '',
  toko: '',
  tersedia: true,
}

function FormSparepart({ dataEdit, onSimpan, onBatal }) {
  // Controlled component: nilai input dikontrol oleh state
  const [form, setForm] = useState(formAwal)
  const [pesanError, setPesanError] = useState('')
  const [sedangMengirim, setSedangMengirim] = useState(false)

  // Isi form dengan data yang diedit, atau kosongkan saat mode tambah
  useEffect(() => {
    if (dataEdit) {
      setForm({
        nama: dataEdit.nama,
        merek: dataEdit.merek,
        kategori: dataEdit.kategori,
        kendaraan: dataEdit.kendaraan,
        harga: String(dataEdit.harga),
        toko: dataEdit.toko,
        tersedia: dataEdit.tersedia,
      })
    } else {
      setForm(formAwal)
    }
    setPesanError('')
  }, [dataEdit])

  const ubahInput = (e) => {
    const { name, value, type, checked } = e.target
    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const kirimForm = async (e) => {
    e.preventDefault()

    if (
      !form.nama.trim() ||
      !form.merek.trim() ||
      !form.kendaraan.trim() ||
      !form.toko.trim()
    ) {
      setPesanError('Nama, merek, kendaraan, dan toko wajib diisi.')
      return
    }

    if (!Number.isInteger(Number(form.harga)) || Number(form.harga) <= 0) {
      setPesanError('Harga harus berupa bilangan bulat lebih dari 0.')
      return
    }

    setSedangMengirim(true)
    setPesanError('')
    try {
      await onSimpan({
        nama: form.nama.trim(),
        merek: form.merek.trim(),
        kategori: form.kategori,
        kendaraan: form.kendaraan.trim(),
        harga: Number(form.harga),
        toko: form.toko.trim(),
        tersedia: form.tersedia,
      })
      if (!dataEdit) setForm(formAwal)
    } catch (error) {
      // Pesan dari backend (validasi 400, duplikat 409, dan lainnya)
      setPesanError(error.message)
    } finally {
      setSedangMengirim(false)
    }
  }

  return (
    <form className="form" onSubmit={kirimForm}>
      <h2>{dataEdit ? 'Ubah sparepart' : 'Tambah sparepart'}</h2>

      <label>
        Nama sparepart
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={ubahInput}
          placeholder="Contoh: Kampas Rem Belakang"
        />
      </label>

      <label>
        Merek
        <input
          type="text"
          name="merek"
          value={form.merek}
          onChange={ubahInput}
          placeholder="Contoh: Federal"
        />
      </label>

      <label>
        Kategori
        <select name="kategori" value={form.kategori} onChange={ubahInput}>
          <option value="Mesin">Mesin</option>
          <option value="Rem">Rem</option>
          <option value="Kelistrikan">Kelistrikan</option>
          <option value="Oli & Cairan">Oli &amp; Cairan</option>
          <option value="Filter">Filter</option>
          <option value="Ban & Velg">Ban &amp; Velg</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </label>

      <label>
        Kendaraan yang cocok
        <input
          type="text"
          name="kendaraan"
          value={form.kendaraan}
          onChange={ubahInput}
          placeholder="Contoh: Yamaha NMAX"
        />
      </label>

      <label>
        Harga (Rp)
        <input
          type="number"
          name="harga"
          min="0"
          value={form.harga}
          onChange={ubahInput}
          placeholder="Contoh: 75000"
        />
      </label>

      <label>
        Nama toko
        <input
          type="text"
          name="toko"
          value={form.toko}
          onChange={ubahInput}
          placeholder="Contoh: Toko Motor Sejahtera"
        />
      </label>

      <label className="label-centang">
        <input
          type="checkbox"
          name="tersedia"
          checked={form.tersedia}
          onChange={ubahInput}
        />
        Stok tersedia
      </label>

      {pesanError && (
        <p className="form-error" role="alert">
          {pesanError}
        </p>
      )}

      <div className="form-tombol">
        <button type="submit" className="tombol-tambah" disabled={sedangMengirim}>
          {sedangMengirim
            ? 'Menyimpan...'
            : dataEdit
              ? 'Simpan perubahan'
              : 'Tambah'}
        </button>
        {dataEdit && (
          <button type="button" className="tombol-batal" onClick={onBatal}>
            Batal
          </button>
        )}
      </div>
    </form>
  )
}

export default FormSparepart
