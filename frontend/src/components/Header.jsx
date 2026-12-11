function Header() {
  return (
    <header className="header">
      <div className="header-isi">
        <svg className="header-logo" viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,6 55,19 55,45 32,58 9,45 9,19" fill="#D62828" />
          <circle cx="32" cy="32" r="10" fill="#1B1D21" />
        </svg>
        <div>
          <h1>OtoPartID</h1>
          <p>Katalog sparepart kendaraan, bandingkan harga sebelum belanja.</p>
        </div>
      </div>
    </header>
  )
}

export default Header
