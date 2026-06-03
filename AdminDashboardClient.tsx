'use client'

import { useState } from 'react'
import { ClipboardList, Hourglass, Wrench, CheckSquare, MessageSquare } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { updateAspirasiStatus } from './actions'
import { submitDiskusi } from '@/app/actions'

const COLORS = ['#dc2626', '#ef4444', '#f87171', '#fca5a5', '#b91c1c', '#991b1b']

export default function AdminDashboardClient({ 
  initialAspirasi, 
  stats, 
  chartData 
}: { 
  initialAspirasi: any[], 
  stats: any, 
  chartData: any[] 
}) {
  const [chatInputs, setChatInputs] = useState<Record<number, string>>({})

  const handleStatusChange = async (id_aspirasi: number, currentStatus: string) => {
    const nextStatus = currentStatus === 'Menunggu' ? 'Proses' : (currentStatus === 'Proses' ? 'Selesai' : 'Menunggu')
    let teknisi = undefined
    if (nextStatus === 'Proses') {
      const nama = prompt('Masukkan nama teknisi yang ditugaskan:')
      if (nama === null) return // Cancel
      teknisi = nama
    }
    await updateAspirasiStatus(id_aspirasi, nextStatus, teknisi)
  }

  const handleSendChat = async (id_pelaporan: number) => {
    const msg = chatInputs[id_pelaporan]
    if (!msg || !msg.trim()) return
    
    setChatInputs(prev => ({ ...prev, [id_pelaporan]: '' }))
    await submitDiskusi(id_pelaporan, msg, 'Admin')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid var(--text-dark)' }}>
          <div style={{ backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ClipboardList size={28} color="var(--text-dark)" />
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-dark)' }}>{stats.totalAduan}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>TOTAL ADUAN</div>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid var(--status-menunggu)' }}>
          <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <Hourglass size={28} color="var(--status-menunggu)" />
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-dark)' }}>{stats.menunggu}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>MENUNGGU</div>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid var(--status-proses)' }}>
          <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <Wrench size={28} color="var(--status-proses)" />
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-dark)' }}>{stats.proses}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>PROSES</div>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid var(--status-selesai)' }}>
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <CheckSquare size={28} color="var(--status-selesai)" />
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-dark)' }}>{stats.selesai}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>SELESAI</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', fontWeight: 600 }}>
            GRAFIK ADUAN PER KATEGORI
          </h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 40 }}>
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis tick={{fill: '#64748b', fontSize: 12}} allowDecimals={false} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '0.5rem', boxShadow: 'var(--shadow-md)' }} itemStyle={{ color: 'var(--primary-color)' }} />
                <Bar dataKey="value" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', fontWeight: 600 }}>
            PROPORSI KATEGORI
          </h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={chartData} cx="50%" cy="45%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '0.5rem', boxShadow: 'var(--shadow-md)' }} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Daftar Pengaduan</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--background-light)' }}>
              <tr>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tanggal</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pelapor</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Kategori & Lokasi</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status & Teknisi</th>
                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {initialAspirasi.map((item, index) => {
                const aspirasi = item.Aspirasi[0]
                const status = aspirasi?.status || 'Menunggu'

                return (
                  <tr key={item.id_pelaporan} style={{ borderTop: index !== 0 ? '1px solid var(--border-light)' : 'none', transition: 'background-color 0.2s' }} className="table-row-hover">
                    <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem' }}>
                      {new Date(item.createdAt).toLocaleDateString('id-ID')}
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{item.siswa.nama}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>NIS: {item.siswa.nis}</div>
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <div style={{ marginBottom: '0.25rem' }}><span className="badge" style={{ backgroundColor: '#f1f5f9', color: 'var(--text-dark)' }}>{item.kategori.ket_kategori}</span></div>
                      <div style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-dark)' }}>
                        📍 {item.lokasi}
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <button 
                        onClick={() => handleStatusChange(aspirasi.id_aspirasi, status)}
                        className={`badge badge-${status.toLowerCase()}`}
                        style={{ border: 'none', cursor: 'pointer', marginBottom: '0.25rem', transition: 'opacity 0.2s' }}
                        title="Klik untuk ubah status"
                      >
                        {status}
                      </button>
                      {aspirasi?.teknisi && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 500, marginTop: '0.25rem' }}>👨‍🔧 {aspirasi.teknisi}</div>
                      )}
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                      <details style={{ position: 'relative', display: 'inline-block' }}>
                        <summary style={{ cursor: 'pointer', color: 'var(--primary-color)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(220,38,38,0.1)', borderRadius: '999px', fontWeight: 600, fontSize: '0.875rem' }}>
                          <MessageSquare size={16} /> Chat ({item.Diskusi.length})
                        </summary>
                        <div style={{ position: 'absolute', right: 0, top: '120%', zIndex: 10, width: '320px', backgroundColor: '#fff', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', boxShadow: 'var(--shadow-lg)', textAlign: 'left' }}>
                          <div style={{ fontWeight: 600, borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>Diskusi Aduan</div>
                          <div style={{ maxHeight: '250px', overflowY: 'auto', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.5rem' }}>
                            {item.Diskusi.length === 0 ? <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>Belum ada pesan</p> : 
                              item.Diskusi.map((msg: any) => (
                                <div key={msg.id_diskusi} style={{ alignSelf: msg.pengirim === 'Admin' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.25rem', textAlign: msg.pengirim === 'Admin' ? 'right' : 'left' }}>{msg.pengirim}</div>
                                  <div style={{ 
                                    padding: '0.65rem 0.85rem', 
                                    borderRadius: '1rem', 
                                    backgroundColor: msg.pengirim === 'Admin' ? 'var(--primary-color)' : '#f1f5f9', 
                                    color: msg.pengirim === 'Admin' ? '#fff' : 'var(--text-dark)', 
                                    fontSize: '0.875rem',
                                    borderBottomRightRadius: msg.pengirim === 'Admin' ? '0' : '1rem',
                                    borderBottomLeftRadius: msg.pengirim === 'Siswa' ? '0' : '1rem'
                                  }}>
                                    {msg.pesan}
                                  </div>
                                </div>
                              ))
                            }
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input 
                              type="text" 
                              className="input-field" 
                              style={{ padding: '0.6rem 1rem', fontSize: '0.875rem' }} 
                              placeholder="Ketik balasan..." 
                              value={chatInputs[item.id_pelaporan] || ''}
                              onChange={(e) => setChatInputs(prev => ({...prev, [item.id_pelaporan]: e.target.value}))}
                              onKeyDown={(e) => e.key === 'Enter' && handleSendChat(item.id_pelaporan)}
                            />
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => handleSendChat(item.id_pelaporan)}>Kirim</button>
                          </div>
                        </div>
                      </details>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <style dangerouslySetInnerHTML={{__html: `
            .table-row-hover:hover { background-color: var(--surface-hover); }
            details > summary { list-style: none; }
            details > summary::-webkit-details-marker { display: none; }
          `}} />
        </div>
      </div>

    </div>
  )
}
