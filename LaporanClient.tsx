'use client'

import { useState } from 'react'

export default function LaporanClient({ 
  initialAspirasi, 
  categories 
}: { 
  initialAspirasi: any[], 
  categories: any[] 
}) {
  const [statusFilter, setStatusFilter] = useState('')
  const [kategoriFilter, setKategoriFilter] = useState('')
  const [nisFilter, setNisFilter] = useState('')
  const [bulanFilter, setBulanFilter] = useState('')

  const filteredData = initialAspirasi.filter(item => {
    const aspirasi = item.Aspirasi[0]
    const status = aspirasi?.status || 'Menunggu'
    
    // Status Filter
    if (statusFilter && status !== statusFilter) return false
    
    // Kategori Filter
    if (kategoriFilter && item.id_kategori.toString() !== kategoriFilter) return false
    
    // NIS Filter
    if (nisFilter && !item.siswa.nis.toString().includes(nisFilter)) return false
    
    // Bulan Filter (Format YYYY-MM)
    if (bulanFilter) {
      const itemDate = new Date(item.createdAt)
      const itemBulan = `${itemDate.getFullYear()}-${String(itemDate.getMonth() + 1).padStart(2, '0')}`
      if (itemBulan !== bulanFilter) return false
    }

    return true
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Filter Section */}
      <div className="card">
        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-dark)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Filter & Kriteria Pencarian Aduan (Laporan)
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Status</label>
            <select className="input-field" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="">-- Semua Status --</option>
              <option value="Menunggu">Menunggu</option>
              <option value="Proses">Sedang Proses</option>
              <option value="Selesai">Telah Selesai</option>
            </select>
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Kategori</label>
            <select className="input-field" value={kategoriFilter} onChange={e => setKategoriFilter(e.target.value)}>
              <option value="">-- Semua Kategori --</option>
              {categories.map(c => (
                <option key={c.id_kategori} value={c.id_kategori}>{c.ket_kategori}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>NIS Siswa</label>
            <input type="text" className="input-field" placeholder="Cari NIS..." value={nisFilter} onChange={e => setNisFilter(e.target.value)} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Filter Bulan</label>
            <input type="month" className="input-field" value={bulanFilter} onChange={e => setBulanFilter(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button className="btn-outline" onClick={() => {
            setStatusFilter('')
            setKategoriFilter('')
            setNisFilter('')
            setBulanFilter('')
          }}>Reset</button>
        </div>
      </div>

      {/* Table Section */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Daftar Aspirasi Masuk</h3>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Menampilkan {filteredData.length} data pengaduan.</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--background-light)' }}>
              <tr>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>ID</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Siswa</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Kategori</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Detail Laporan</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Tanggal Masuk</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => {
                const aspirasi = item.Aspirasi[0]
                const status = aspirasi?.status || 'Menunggu'

                return (
                  <tr key={item.id_pelaporan} style={{ borderTop: index !== 0 ? '1px solid var(--border-light)' : 'none' }}>
                    <td style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--primary-color)' }}>#{item.id_pelaporan}</td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{item.siswa.nis}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.siswa.kelas}</div>
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>{item.kategori.ket_kategori}</td>
                    <td style={{ padding: '1.25rem 1.5rem', maxWidth: '300px' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--primary-color)', marginBottom: '0.25rem' }}>📍 {item.lokasi}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-dark)' }}>{item.ket}</div>
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem' }}>
                      {new Date(item.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} WIB
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
