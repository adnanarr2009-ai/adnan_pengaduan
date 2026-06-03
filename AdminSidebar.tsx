'use client'

import { Volume2, LayoutDashboard, Users, FileText, LogOut } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logoutAdmin } from '@/app/admin/login/actions'

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <div className="logo" style={{ justifyContent: 'center', color: 'var(--primary-color)' }}>
          <div className="logo-icon"><Volume2 size={24} /></div>
          YAJcomp
        </div>
      </div>
      
      <nav className="admin-nav">
        <Link href="/admin/dashboard" className={`admin-nav-item ${pathname === '/admin/dashboard' ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          Dashboard
        </Link>
        <Link href="/admin/laporan" className={`admin-nav-item ${pathname === '/admin/laporan' ? 'active' : ''}`}>
          <FileText size={20} />
          Semua Laporan
        </Link>
        <Link href="/admin/siswa" className={`admin-nav-item ${pathname === '/admin/siswa' ? 'active' : ''}`}>
          <Users size={20} />
          Data Siswa
        </Link>
      </nav>

      <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
        <form action={logoutAdmin}>
          <button type="submit" className="admin-nav-item" style={{ width: '100%', color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.05)', border: 'none', cursor: 'pointer' }}>
            <LogOut size={20} />
            Logout System
          </button>
        </form>
      </div>
    </aside>
  )
}
