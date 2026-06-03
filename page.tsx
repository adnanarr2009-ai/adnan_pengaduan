import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { Volume2 } from 'lucide-react'
import AdminDashboardClient from './AdminDashboardClient'
import AdminSidebar from '../AdminSidebar'

export default async function AdminDashboardPage() {
  const cookieStore = await cookies()
  const isAdmin = cookieStore.get('admin_session')?.value === 'true'

  if (!isAdmin) {
    redirect('/admin/login')
  }

  const aspirasiList = await prisma.inputAspirasi.findMany({
    include: {
      siswa: true,
      kategori: true,
      Aspirasi: true,
      Diskusi: {
        orderBy: { createdAt: 'asc' }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  const kategoriList = await prisma.kategori.findMany()

  // Calculate stats
  const totalAduan = aspirasiList.length
  let menunggu = 0
  let proses = 0
  let selesai = 0

  aspirasiList.forEach(a => {
    const status = a.Aspirasi[0]?.status || 'Menunggu'
    if (status === 'Menunggu') menunggu++
    else if (status === 'Proses') proses++
    else if (status === 'Selesai') selesai++
  })

  // Prepare chart data
  const chartData = kategoriList.map(k => {
    const count = aspirasiList.filter(a => a.id_kategori === k.id_kategori).length
    return { name: k.ket_kategori, value: count }
  }).filter(d => d.value > 0)

  return (
    <div className="admin-layout animate-fade-in">
      <AdminSidebar />

      {/* Main Content Area */}
      <main className="admin-main">
        
        {/* Topbar */}
        <header className="admin-topbar">
          <div>
            <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Overview</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>Administrator</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Online</div>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
              A
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="admin-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Panel Kontrol</h1>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>Kelola seluruh pengaduan sarana sekolah secara efisien.</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-outline" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                📊 Export Excel
              </button>
              <button className="btn-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                🖨️ Cetak PDF
              </button>
            </div>
          </div>

          <AdminDashboardClient 
            initialAspirasi={aspirasiList} 
            stats={{ totalAduan, menunggu, proses, selesai }}
            chartData={chartData}
          />
        </div>
      </main>

    </div>
  )
}
