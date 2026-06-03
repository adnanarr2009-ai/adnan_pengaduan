'use client'

import { useActionState } from 'react'
import { loginAdmin } from './actions'
import { Volume2 } from 'lucide-react'
import Link from 'next/link'

export default function AdminLogin() {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      return await loginAdmin(formData)
    },
    null
  )

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', justifyContent: 'center', backgroundColor: 'var(--background-light)' }}>
      
      {/* Header Logo centered */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <div style={{ backgroundColor: 'var(--primary-color)', padding: '0.5rem', borderRadius: '0.5rem', color: '#fff', display: 'flex' }}>
          <Volume2 size={28} />
        </div>
        <h1 style={{ fontSize: '1.75rem', margin: 0, color: 'var(--primary-color)' }}>YAJcomp</h1>
      </div>

      <div className="card" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.5rem', color: 'var(--text-dark)' }}>Portal Admin</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
          Login untuk mengelola seluruh data pengaduan sarana.
        </p>
        
        {state?.error && (
          <div style={{ 
            padding: '0.75rem', marginBottom: '1.5rem', borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#dc2626', textAlign: 'center', fontSize: '0.875rem', fontWeight: 500
          }}>
            {state.error}
          </div>
        )}

        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Username
            </label>
            <input 
              type="text" 
              name="username" 
              required 
              className="input-field" 
              style={{ fontSize: '1rem', padding: '1rem' }}
              defaultValue="admin"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Password
            </label>
            <input 
              type="password" 
              name="password" 
              required 
              className="input-field" 
              style={{ fontSize: '1rem', padding: '1rem' }}
              defaultValue="password123"
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{ padding: '1rem', width: '100%', marginTop: '0.5rem' }} disabled={isPending}>
            {isPending ? 'Logging in...' : 'Login Sekarang'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/" style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500, transition: 'color 0.2s' }}>
            &larr; Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  )
}
