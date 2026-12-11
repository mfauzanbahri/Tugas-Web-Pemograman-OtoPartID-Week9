import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import RingkasanSparepart from './components/RingkasanSparepart'
import FormSparepart from './components/FormSparepart'
import DaftarSparepart from './components/DaftarSparepart'
import TokoRekanan from './components/TokoRekanan'
import IndikatorLoading from './components/IndikatorLoading'
import PesanError from './components/PesanError'
import {
  ambilSemuaSparepart,
  tambahSparepart,
  ubahSparepart,
  hapusSparepart,
} from './services/api'
import './App.css'

function App() {
  // status: 'loading' | 'success' | 'error'
  const [status, setStatus] = useState('loading')
  const [pesanError, setPesanError] = useState('')
  const [daftarSparepart, setDaftarSparepart] = useState([])
  const [sparepartDiedit, setSparepartDiedit] = useState(null)
  const [pesanAksi, setPesanAksi] = useState('')

  // GET: ambil semua sparepart dari backend
  const muatSparepart = useCallback(async () => {
    setStatus('loading')
    setPesanError('')
    try {
      const data = await ambilSemuaSparepart()
      setDaftarSparepart(data)
      setStatus('success')
    } catch (error) {
      setPesanError(error.message)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    muatSparepart()
  }, [muatSparepart])

  // POST atau PATCH, tergantung sedang menambah atau mengubah
  const simpanSparepart = async (data) => {
    setPesanAksi('')
    if (sparepartDiedit) {
      const hasil = await ubahSparepart(sparepartDiedit.id, data)
      setDaftarSparepart((sebelumnya) =>
        sebelumnya.map((s) => (s.id === hasil.id ? hasil : s)),
      )
      setSparepartDiedit(null)
    } else {
      const hasil = await tambahSparepart(data)
      setDaftarSparepart((sebelumnya) => [...sebelumnya, hasil])
    }
  }

  // DELETE
  const hapusDariDaftar = async (id) => {
    setPesanAksi('')
    try {
      await hapusSparepart(id)
      setDaftarSparepart((sebelumnya) => sebelumnya.filter((s) => s.id !== id))
      if (sparepartDiedit?.id === id) setSparepartDiedit(null)
    } catch (error) {
      setPesanAksi(error.message)
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="konten">
        {status === 'loading' && (
          <IndikatorLoading teks="Memuat data sparepart dari server..." />
        )}

        {status === 'error' && (
          <PesanError
            judul="Data sparepart gagal dimuat"
            pesan={pesanError}
            onCobaLagi={muatSparepart}
          />
        )}

        {status === 'success' && (
          <>
            <RingkasanSparepart daftar={daftarSparepart} />
            <div className="kolom">
              <FormSparepart
                dataEdit={sparepartDiedit}
                onSimpan={simpanSparepart}
                onBatal={() => setSparepartDiedit(null)}
              />
              <div>
                {pesanAksi && (
                  <p className="form-error aksi-error" role="alert">
                    {pesanAksi}
                  </p>
                )}
                <DaftarSparepart
                  daftar={daftarSparepart}
                  onUbah={setSparepartDiedit}
                  onHapus={hapusDariDaftar}
                />
              </div>
            </div>
          </>
        )}

        <TokoRekanan />
      </main>
      <footer className="footer">
        Muhammad Fauzan Bahri · 103022400011 · SE4804 · Tugas Bab 9 NestJS dan MVC
      </footer>
    </div>
  )
}

export default App
