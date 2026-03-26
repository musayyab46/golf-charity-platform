import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/useAuth'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

// refresh prop: a number that increments when parent wants us to re-fetch
export default function ScoreList({ refresh }) {
  const { user } = useAuth()
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.id) return

    async function loadScores() {
      const { data, error } = await supabase
        .from('scores')
        .select('*')
        .eq('user_id', user.id)
        .order('played_on', { ascending: false }) // newest first
        .limit(5)

      if (!error) setScores(data)
      setLoading(false)
    }

    loadScores()
  }, [refresh, user?.id]) // re-runs when refresh or user ID changes

  async function fetchScores() {
    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user.id)
      .order('played_on', { ascending: false }) // newest first
      .limit(5)

    if (!error) setScores(data)
    setLoading(false)
  }

  async function deleteScore(id) {
    const { error } = await supabase
      .from('scores')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Could not delete score')
    } else {
      toast.success('Score removed')
      fetchScores() // refresh list after delete
    }
  }

  if (loading) return <p style={{ color: '#888' }}>Loading scores...</p>

  if (scores.length === 0) return (
    <p style={{ color: '#888', fontStyle: 'italic' }}>
      No scores yet. Add your first score above.
    </p>
  )

  return (
    <div>
      <h3 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>
        Your scores ({scores.length}/5)
      </h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
            <th style={{ padding: '0.5rem 0.75rem', color: '#555' }}>Date</th>
            <th style={{ padding: '0.5rem 0.75rem', color: '#555' }}>Score</th>
            <th style={{ padding: '0.5rem 0.75rem', color: '#555' }}></th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score, index) => (
            <tr key={score.id} style={{
              borderBottom: '1px solid #f0f0f0',
              background: index === 0 ? '#f8f8ff' : 'white' // highlight newest
            }}>
              <td style={{ padding: '0.6rem 0.75rem' }}>
                {format(new Date(score.played_on), 'dd MMM yyyy')}
              </td>
              <td style={{ padding: '0.6rem 0.75rem', fontWeight: 600, color: '#534AB7' }}>
                {score.value}
              </td>
              <td style={{ padding: '0.6rem 0.75rem', textAlign: 'right' }}>
                <button
                  onClick={() => deleteScore(score.id)}
                  style={{
                    background: 'none', border: 'none',
                    color: '#e74c3c', cursor: 'pointer',
                    fontSize: '0.85rem', padding: '0.2rem 0.5rem'
                  }}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}