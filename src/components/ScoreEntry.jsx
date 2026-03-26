import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/useAuth'
import toast from 'react-hot-toast'

export default function ScoreEntry({ onScoreAdded }) {
  const { user } = useAuth()
  const [value, setValue] = useState('')
  const [playedOn, setPlayedOn] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    // Validate score range
    const score = parseInt(value)
    if (score < 1 || score > 45) {
      toast.error('Score must be between 1 and 45')
      return
    }

    setLoading(true)

    const { error } = await supabase
      .from('scores')
      .insert({
        user_id: user.id,
        value: score,
        played_on: playedOn
      })

    if (error) {
      toast.error('Failed to save score')
    } else {
      toast.success('Score added!')
      setValue('')       // reset form
      setPlayedOn('')
      onScoreAdded()    // tell parent to refresh the score list
    }
    setLoading(false)
  }

  return (
    <div style={{
      background: '#f8f8ff', border: '1px solid #e0deff',
      borderRadius: '10px', padding: '1.25rem', marginBottom: '1.5rem'
    }}>
      <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1rem' }}>Add a score</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '120px' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem', color: '#555' }}>
            Stableford score (1–45)
          </label>
          <input
            type="number"
            value={value}
            onChange={e => setValue(e.target.value)}
            min="1" max="45"
            required
            placeholder="e.g. 36"
            style={{
              width: '100%', padding: '0.55rem 0.75rem',
              border: '1px solid #ddd', borderRadius: '8px',
              fontSize: '0.95rem', boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ flex: 1, minWidth: '150px' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem', color: '#555' }}>
            Date played
          </label>
          <input
            type="date"
            value={playedOn}
            onChange={e => setPlayedOn(e.target.value)}
            required
            max={new Date().toISOString().split('T')[0]} // can't enter future dates
            style={{
              width: '100%', padding: '0.55rem 0.75rem',
              border: '1px solid #ddd', borderRadius: '8px',
              fontSize: '0.95rem', boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '0.55rem 1.25rem',
              background: '#534AB7', color: 'white',
              border: 'none', borderRadius: '8px',
              fontSize: '0.95rem', fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Saving...' : 'Add score'}
          </button>
        </div>
      </form>
    </div>
  )
}