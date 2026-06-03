'use client'

import { useState } from 'react'
import { submitAspirasi, submitDiskusi, submitRating } from '@/app/actions'
import { MapPin, User, Star } from 'lucide-react'

export default function SiswaDashboardClient({ categories, aspirasiList }: { categories: any[], aspirasiList: any[] }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [chatInputs, setChatInputs] = useState<Record<number, string>>({})

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    const res = await submitAspirasi(formData)
    setIsSubmitting(false)
    if (res.error) alert(res.error)
    else {
      alert(res.message)
      e.currentTarget.reset()
    }
  }

  const handleSendChat = async (id_pelaporan: number) => {
    const msg = chatInputs[id_pelaporan]
    if (!msg || !msg.trim()) return
    
    setChatInputs(prev => ({ ...prev, [id_pelaporan]: '' }))
    await submitDiskusi(id_pelaporan, msg, 'Siswa')
  }

  const handleRating = async (id_aspirasi: number, rating: number) => {
    await submitRating(id_aspirasi, rating)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
      
      {/* Left Column: Form */}
      <div>
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-light)', paddingBottom: '0.75rem' }}>Formulir Aspirasi Baru</h2>
          
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                KATEGORI SARANA
              </label>
              <select name="id_kategori" required className="input-field">
                <option value="">-- Pilih Kategori --</option>
                {categories.map(c => <option key={c.id_kategori} value={c.id_kategori}>{c.ket_kategori}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                LOKASI KEJADIAN / RUANGAN
              </label>
              <input type="text" name="lokasi" required className="input-field" placeholder="Contoh: Perpustakaan Lantai 2" />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                DETAIL MASALAH
              </label>
              <textarea name="ket" required className="input-field" rows={4} placeholder="Jelaskan secara spesifik kerusakan..."></textarea>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                UPLOAD FOTO BUKTI (OPSIONAL)
              </label>
              <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--background-light)', padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px dashed var(--text-muted)' }}>
                <input type="file" name="foto" accept="image/*" style={{ width: '100%', fontSize: '0.875rem' }} />
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Format: JPG/PNG/WEBP. Max 2MB.</p>
            </div>

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Mengirim...' : 'Kirim Pengaduan'}
            </button>
          </form>
        </div>
      </div>

      {/* Right Column: History */}
      <div>
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-light)', paddingBottom: '0.75rem' }}>Riwayat Pengaduan Anda</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
            {aspirasiList.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                <p>Belum ada pengaduan yang dibuat.</p>
              </div>
            ) : (
              aspirasiList.map(item => {
                const aspirasi = item.Aspirasi[0]
                const status = aspirasi?.status || 'Menunggu'
                const isSelesai = status === 'Selesai'

                return (
                  <div key={item.id_pelaporan} style={{ border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', padding: '1.5rem', backgroundColor: '#fff', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span className={`badge badge-${status.toLowerCase()}`}>● {status}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {new Date(item.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} WIB
                        </span>
                      </div>
                      <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', backgroundColor: 'var(--background-light)', color: 'var(--text-dark)', borderRadius: 'var(--radius-sm)', fontWeight: 500 }}>
                        {item.kategori.ket_kategori}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <MapPin size={16} color="var(--primary-color)" />
                      <strong style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{item.lokasi}</strong>
                    </div>
                    
                    <p style={{ margin: '0 0 1rem 0', color: 'var(--text-dark)' }}>{item.ket}</p>

                    {item.foto_bukti && (
                      <div style={{ marginBottom: '1rem' }}>
                        <img src={item.foto_bukti} alt="Bukti" style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
                      </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)', fontSize: '0.875rem', backgroundColor: 'rgba(220, 38, 38, 0.05)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                      <User size={16} />
                      <span>Ditugaskan kepada: <strong>{aspirasi?.teknisi || 'Belum ditugaskan'}</strong></span>
                    </div>

                    {/* Chat Area */}
                    <div style={{ backgroundColor: 'var(--background-light)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-light)', fontSize: '0.875rem', fontWeight: 600, backgroundColor: 'rgba(0,0,0,0.02)' }}>
                        💬 Diskusi / Update
                      </div>
                      <div style={{ padding: '1rem', maxHeight: '250px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#fff' }}>
                        {item.Diskusi.length === 0 ? (
                          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Belum ada pesan</p>
                        ) : (
                          item.Diskusi.map((msg: any) => (
                            <div key={msg.id_diskusi} style={{ alignSelf: msg.pengirim === 'Siswa' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem', textAlign: msg.pengirim === 'Siswa' ? 'right' : 'left' }}>
                                {msg.pengirim} • {new Date(msg.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                              </div>
                              <div style={{ 
                                padding: '0.75rem', borderRadius: '1rem', 
                                backgroundColor: msg.pengirim === 'Siswa' ? 'var(--primary-color)' : '#f1f5f9',
                                color: msg.pengirim === 'Siswa' ? '#fff' : 'var(--text-dark)',
                                borderBottomRightRadius: msg.pengirim === 'Siswa' ? '0' : '1rem',
                                borderBottomLeftRadius: msg.pengirim === 'Admin' ? '0' : '1rem',
                                boxShadow: 'var(--shadow-sm)'
                              }}>
                                {msg.pesan}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                      
                      {!isSelesai && (
                        <div style={{ padding: '0.75rem', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '0.5rem', backgroundColor: '#fff' }}>
                          <input 
                            type="text" 
                            className="input-field" 
                            style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--background-light)' }} 
                            placeholder="Ketik pesan..." 
                            value={chatInputs[item.id_pelaporan] || ''}
                            onChange={(e) => setChatInputs(prev => ({...prev, [item.id_pelaporan]: e.target.value}))}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendChat(item.id_pelaporan)}
                          />
                          <button 
                            className="btn-primary" 
                            style={{ padding: '0.5rem 1rem' }}
                            onClick={() => handleSendChat(item.id_pelaporan)}
                          >
                            Kirim
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Rating Section */}
                    {isSelesai && (
                      <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(245, 158, 11, 0.05)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-dark)' }}>Beri nilai pelayanan:</span>
                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                          {[1,2,3,4,5].map(star => (
                            <Star 
                              key={star} 
                              size={24} 
                              style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                              color={star <= (aspirasi?.rating || 0) ? '#f59e0b' : 'var(--border-light)'}
                              fill={star <= (aspirasi?.rating || 0) ? '#f59e0b' : 'transparent'}
                              onClick={() => handleRating(aspirasi.id_aspirasi, star)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

    </div>
  )
}
