import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault() // stops page from refreshing on form submit
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      toast.error(error.message) // shows a red toast notification
    } else {
      toast.success('Welcome back!')
      navigate('/dashboard') // redirect to dashboard on success
    }
    setLoading(false)
  }

  return (
    <div style={{
      maxWidth: '420px', margin: '4rem auto',
      background: 'white', borderRadius: '12px',
      padding: '2rem', boxShadow: '0 2px 16px rgba(0,0,0,0.08)'
    }}>
      <h1 style={{ marginBottom: '0.25rem', fontSize: '1.5rem' }}>Welcome back</h1>
      <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Sign in to your account
      </p>

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 500 }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            style={{
              width: '100%', padding: '0.6rem 0.8rem',
              border: '1px solid #ddd', borderRadius: '8px',
              fontSize: '0.95rem', boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 500 }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            style={{
              width: '100%', padding: '0.6rem 0.8rem',
              border: '1px solid #ddd', borderRadius: '8px',
              fontSize: '0.95rem', boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%', padding: '0.7rem',
            background: '#534AB7', color: 'white',
            border: 'none', borderRadius: '8px',
            fontSize: '1rem', fontWeight: 500,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#666' }}>
        Don't have an account?{' '}
        <Link to="/register" style={{ color: '#534AB7', fontWeight: 500 }}>Sign up</Link>
      </p>
    </div>
  )
}