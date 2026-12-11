export function formatRupiah(angka) {
  return 'Rp' + Number(angka).toLocaleString('id-ID')
}
