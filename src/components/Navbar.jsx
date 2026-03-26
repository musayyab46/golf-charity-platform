import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

export default function Navbar() {
  const { user, profile, signOut } = useAuth()

  return (
    <nav style={{
      background: '#1a1a2e', color: 'white', padding: '1rem 2rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
    }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '1.2rem' }}>
        Golf Charity
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/charities" style={{ color: '#ccc', textDecoration: 'none' }}>Charities</Link>
        <Link to="/draws" style={{ color: '#ccc', textDecoration: 'none' }}>Draws</Link>
        {user ? (
          <>
            <Link to="/dashboard" style={{ color: '#ccc', textDecoration: 'none' }}>Dashboard</Link>
            {/* Show admin link only for users with admin role */}
            {profile?.role === 'admin' && (
              <Link to="/admin" style={{ color: '#ccc', textDecoration: 'none' }}>Admin</Link>
            )}
            <button onClick={signOut} style={{
              background: 'transparent', border: '1px solid #555',
              color: 'white', padding: '0.3rem 0.8rem', borderRadius: '6px', cursor: 'pointer'
            }}>Sign out</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#ccc', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{
              background: '#534AB7', color: 'white', padding: '0.3rem 0.9rem',
              borderRadius: '6px', textDecoration: 'none'
            }}>Sign up</Link>
          </>
        )}
      </div>
    </nav>
  )
}