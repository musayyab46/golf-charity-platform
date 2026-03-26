import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function Draws() {
  const [draws, setDraws] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDraws() {
      const { data, error } = await supabase
        .from('draws')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching draws:', error)
      } else {
        setDraws(data || [])
      }
      setLoading(false)
    }

    loadDraws()
  }, [])

  if (loading) return <p>Loading draws...</p>

  return (
    <div>
      <h1 style={{ marginBottom: '0.25rem' }}>Draw Results</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        View the latest published draw results
      </p>

      {draws.length === 0 ? (
        <div style={{
          background: 'white', border: '1px solid #eee',
          borderRadius: '10px', padding: '2rem', textAlign: 'center'
        }}>
          <p style={{ color: '#888', fontSize: '1.1rem' }}>No draws have been published yet.</p>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            Check back later for the latest results!
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {draws.map(draw => (
            <DrawResult key={draw.id} draw={draw} />
          ))}
        </div>
      )}
    </div>
  )
}

function DrawResult({ draw }) {
  return (
    <div style={{
      background: 'white', border: '1px solid #eee',
      borderRadius: '10px', padding: '1.5rem'
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem'
      }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#534AB7' }}>
          {draw.month} Draw Results
        </h2>
        <span style={{
          background: '#e8f5e9', color: '#2e7d32',
          padding: '0.3rem 0.8rem', borderRadius: '20px',
          fontSize: '0.85rem', fontWeight: 500
        }}>
          Published
        </span>
      </div>

      {/* Drawn numbers */}
      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{
          margin: '0 0 0.75rem', fontSize: '0.9rem',
          fontWeight: 500, color: '#555'
        }}>
          Winning Numbers
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {draw.drawn_numbers.map(number => (
            <div key={number} style={{
              width: '50px', height: '50px',
              background: 'linear-gradient(135deg, #534AB7 0%, #7B73D4 100%)',
              color: 'white', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '1.1rem'
            }}>
              {number}
            </div>
          ))}
        </div>
      </div>

      {/* Prize breakdown */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '1rem', marginBottom: '1.5rem'
      }}>
        {(() => {
          const totalPool = draw.prize_pool?.total ?? 0
          const fallback = totalPool > 0
            ? {
                five_match: totalPool * 0.5,
                four_match: totalPool * 0.3,
                three_match: totalPool * 0.2
              }
            : { five_match: 0, four_match: 0, three_match: 0 }

          const resolved = {
            five_match: draw.prize_pool?.five_match ?? fallback.five_match,
            four_match: draw.prize_pool?.four_match ?? fallback.four_match,
            three_match: draw.prize_pool?.three_match ?? fallback.three_match
          }

          const tiers = [
            { label: '5-match Jackpot', value: `£${resolved.five_match.toFixed(2)}`, color: '#2e7d32' },
            { label: '4-match Prize', value: `£${resolved.four_match.toFixed(2)}`, color: '#f57c00' },
            { label: '3-match Prize', value: `£${resolved.three_match.toFixed(2)}`, color: '#1976d2' }
          ]

          return tiers.map(tier => (
            <div key={tier.label} style={{
              background: '#f8f9fa', borderRadius: '8px',
              padding: '1rem', textAlign: 'center'
            }}>
              <p style={{
                margin: '0 0 0.5rem', fontSize: '0.85rem',
                color: '#666', fontWeight: 500
              }}>
                {tier.label}
              </p>
              <p style={{
                margin: 0, fontSize: '1.3rem', fontWeight: 700,
                color: tier.color
              }}>
                {tier.value}
              </p>
            </div>
          ))
        })()}
      </div>

      {/* Draw info */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        fontSize: '0.9rem', color: '#666'
      }}>
        <span>Mode: <strong>{draw.mode}</strong></span>
        <span>Total Pool: <strong>£{draw.prize_pool?.total?.toFixed(2) || '0.00'}</strong></span>
        <span>Draw Date: <strong>{new Date(draw.created_at).toLocaleDateString()}</strong></span>
      </div>

      {/* Jackpot rollover notice */}
      {draw.jackpot_rollover > 0 && (
        <div style={{
          marginTop: '1rem', padding: '0.75rem',
          background: '#fff3e0', border: '1px solid #ffcc80',
          borderRadius: '6px', fontSize: '0.9rem', color: '#e65100'
        }}>
          <strong>No jackpot winner!</strong> £{draw.jackpot_rollover.toFixed(2)} rolls over to next month's draw.
        </div>
      )}
    </div>
  )
}