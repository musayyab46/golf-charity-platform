import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

export default function Home() {
  const { user } = useAuth()

  return (
    <div>

      {/* ── HERO ── */}
      <div style={{
        textAlign: 'center', padding: '4rem 1rem 3rem',
        maxWidth: '680px', margin: '0 auto'
      }}>
        <span style={{
          background: '#EEEDFE', color: '#534AB7',
          padding: '0.3rem 0.9rem', borderRadius: '20px',
          fontSize: '0.85rem', fontWeight: 500
        }}>
          Golf · Charity · Prizes
        </span>

        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          margin: '1rem 0 1rem', lineHeight: 1.2
        }}>
          Play golf.<br />Support charity.<br />Win prizes.
        </h1>

        <p style={{
          fontSize: '1.1rem', color: '#555',
          lineHeight: 1.7, marginBottom: '2rem'
        }}>
          Subscribe, enter your Stableford scores, and take part in monthly
          prize draws — while a portion of every subscription goes directly
          to a charity you believe in.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <Link to="/dashboard" style={{
              background: '#534AB7', color: 'white',
              padding: '0.75rem 2rem', borderRadius: '8px',
              textDecoration: 'none', fontWeight: 600, fontSize: '1rem'
            }}>
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" style={{
                background: '#534AB7', color: 'white',
                padding: '0.75rem 2rem', borderRadius: '8px',
                textDecoration: 'none', fontWeight: 600, fontSize: '1rem'
              }}>
                Get started
              </Link>
              <Link to="/login" style={{
                background: 'white', color: '#534AB7',
                padding: '0.75rem 2rem', borderRadius: '8px',
                textDecoration: 'none', fontWeight: 600, fontSize: '1rem',
                border: '1px solid #534AB7'
              }}>
                Sign in
              </Link>
            </>
          )}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem', margin: '2rem 0 3rem'
      }}>
        {[
          { step: '1', title: 'Subscribe', desc: 'Choose a monthly or yearly plan. A portion goes straight to your chosen charity.' },
          { step: '2', title: 'Enter scores', desc: 'Log your last 5 Stableford scores. These are your draw entries.' },
          { step: '3', title: 'Win prizes', desc: 'Monthly draws match your scores. 3, 4, or 5 matches win from the prize pool.' },
        ].map(item => (
          <div key={item.step} style={{
            background: 'white', border: '1px solid #eee',
            borderRadius: '12px', padding: '1.5rem'
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: '#534AB7', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '1rem', marginBottom: '0.75rem'
            }}>
              {item.step}
            </div>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>{item.title}</h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* ── PRIZE POOL BREAKDOWN ── */}
      <div style={{
        background: '#1a1a2e', color: 'white',
        borderRadius: '12px', padding: '2rem', marginBottom: '3rem'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '1.25rem', fontSize: '1.2rem' }}>
          Prize pool breakdown
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem'
        }}>
          {[
            { match: '5 numbers', share: '40%', label: 'Jackpot — rolls over if unclaimed' },
            { match: '4 numbers', share: '35%', label: 'Split equally among winners' },
            { match: '3 numbers', share: '25%', label: 'Split equally among winners' },
          ].map(tier => (
            <div key={tier.match} style={{
              background: 'rgba(255,255,255,0.07)',
              borderRadius: '10px', padding: '1rem'
            }}>
              <p style={{ margin: '0 0 0.25rem', fontSize: '0.8rem', color: '#aaa' }}>{tier.match}</p>
              <p style={{ margin: '0 0 0.25rem', fontSize: '1.8rem', fontWeight: 700, color: '#A89EF5' }}>
                {tier.share}
              </p>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#888' }}>{tier.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA FOOTER ── */}
      {!user && (
        <div style={{ textAlign: 'center', padding: '2rem 1rem 3rem' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Ready to play?</h2>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>
            Join hundreds of golfers supporting great causes.
          </p>
          <Link to="/register" style={{
            background: '#534AB7', color: 'white',
            padding: '0.75rem 2.5rem', borderRadius: '8px',
            textDecoration: 'none', fontWeight: 600, fontSize: '1rem'
          }}>
            Create free account
          </Link>
        </div>
      )}
    </div>
  )
}