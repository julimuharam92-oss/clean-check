import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co',
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder'
)

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  async function login(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    setLoading(false)

    if (error) {
      setError('Login gagal. Periksa email dan password.')
      return
    }

    setUser(data.user)
  }

  async function logout() {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <main className="app">
      <header className="header">
        <div className="logo">CC</div>
        <div>
          <h1>CLEAN CHECK</h1>
          <p>Warehouse & Office Cleaning System</p>
        </div>
      </header>

      {!user ? (
        <section className="login-card">
          <h2>Selamat Datang</h2>
          <p>Silakan login untuk memulai checklist kebersihan.</p>

          <form onSubmit={login}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Masukkan email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            {error && <p className="error">{error}</p>}

            <button disabled={loading}>
              {loading ? 'Memproses...' : 'LOGIN'}
            </button>
          </form>
        </section>
      ) : (
        <section className="dashboard">
          <h2>Dashboard CLEAN CHECK</h2>
          <p>Login berhasil.</p>
          <p>Akun: {user.email}</p>

          <div className="menu-grid">
            <div className="menu-card">Checklist Harian</div>
            <div className="menu-card">Area Kebersihan</div>
            <div className="menu-card">Verifikasi</div>
            <div className="menu-card">Riwayat</div>
            <div className="menu-card">Laporan</div>
          </div>

          <button onClick={logout}>LOGOUT</button>
        </section>
      )}

      <footer>© 2026 CLEAN CHECK</footer>
    </main>
  )
}
