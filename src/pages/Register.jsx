import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function Register() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(e) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName } // this goes into raw_user_meta_data
        // our DB trigger reads this and saves it to profiles.full_name
      }
    })

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Account created! Please check your email to confirm.')
      navigate('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div style={{
      maxWidth: '420px', margin: '4rem auto',
      background: 'white', borderRadius: '12px',
      padding: '2rem', boxShadow: '0 2px 16px rgba(0,0,0,0.08)'
    }}>
      <h1 style={{ marginBottom: '0.25rem', fontSize: '1.5rem' }}>Create account</h1>
      <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Join the Golf Charity Platform
      </p>

      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 500 }}>
            Full name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            required
            placeholder="John Smith"
            style={{
              width: '100%', padding: '0.6rem 0.8rem',
              border: '1px solid #ddd', borderRadius: '8px',
              fontSize: '0.95rem', boxSizing: 'border-box'
            }}
          />
        </div>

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
            placeholder="min 6 characters"
            minLength={6}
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
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#666' }}>
        Already have an account?{' '}
        <Link to="/login" style={{ color: '#534AB7', fontWeight: 500 }}>Sign in</Link>
      </p>
    </div>
  )
}