// Semua pemanggilan ke backend NestJS dikumpulkan di sini
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

async function kirimRequest(path, opsi = {}) {
  let respons
  try {
    respons = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opsi,
    })
  } catch {
    throw new Error(
      'Tidak dapat terhubung ke backend. Pastikan server NestJS sudah berjalan.',
    )
  }

  if (!respons.ok) {
    // NestJS mengirim { message: string | string[] } saat error
    const isi = await respons.json().catch(() => null)
    const pesan = Array.isArray(isi?.message)
      ? isi.message.join(', ')
      : isi?.message
    throw new Error(pesan ?? `Server membalas dengan status ${respons.status}.`)
  }

  return respons.json()
}

export const ambilSemuaSparepart = () => kirimRequest('/spareparts')

export const tambahSparepart = (data) =>
  kirimRequest('/spareparts', { method: 'POST', body: JSON.stringify(data) })

export const ubahSparepart = (id, data) =>
  kirimRequest(`/spareparts/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })

export const hapusSparepart = (id) =>
  kirimRequest(`/spareparts/${id}`, { method: 'DELETE' })
