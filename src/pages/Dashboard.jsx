import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/useAuth'
import { supabase } from '../lib/supabase'
import ScoreEntry from '../components/ScoreEntry'
import ScoreList from '../components/ScoreList'
import toast from 'react-hot-toast'
import {Link } from 'react-router-dom'

export default function Dashboard() {
  const { user, profile } = useAuth()
  const [subscription, setSubscription] = useState(null)
  const [charities, setCharities] = useState([])
  const [selectedCharity, setSelectedCharity] = useState('')
  const [charityPercent, setCharityPercent] = useState(10)
  const [scoreRefresh, setScoreRefresh] = useState(0)
  const [loading, setLoading] = useState(true)
  const [subscribing, setSubscribing] = useState(false)
  const [recentDraws, setRecentDraws] = useState([])

  useEffect(() => {
    if (!user?.id) return

    async function loadDashboardData() {
      await fetchDashboardData()
    }
    loadDashboardData()
  }, [user?.id])

  async function fetchDashboardData() {
    try {
      // Fetch subscription, charities, and recent draws in parallel
      const [subResult, charityResult, drawsResult] = await Promise.all([
        supabase.from('subscriptions').select('*').eq('user_id', user.id).single(),
        supabase.from('charities').select('id, name'),
        supabase.from('draws').select('*').eq('status', 'published').order('created_at', { ascending: false }).limit(3)
      ])

      // Handle subscription - it might not exist
      if (subResult.error && subResult.error.code !== 'PGRST116') {
        console.error('Error fetching subscription:', subResult.error)
      } else if (subResult.data) {
        setSubscription(subResult.data)
      }

      if (charityResult.error) {
        console.error('Error fetching charities:', charityResult.error)
        // Set empty array if error
        setCharities([])
      } else if (charityResult.data) {
        setCharities(charityResult.data)
      } else {
        // If no charities in database, set empty array
        setCharities([])
      }

      // Handle recent draws
      if (drawsResult.error) {
        console.error('Error fetching draws:', drawsResult.error)
        setRecentDraws([])
      } else {
        setRecentDraws(drawsResult.data || [])
      }

      // Pre-fill charity fields from profile
      if (profile?.charity_id) setSelectedCharity(profile.charity_id)
      if (profile?.charity_percent) setCharityPercent(profile.charity_percent)
    } catch (error) {
      console.error('Unexpected error in fetchDashboardData:', error)
      // Set empty arrays on error
      setCharities([])
      setRecentDraws([])
    } finally {
      setLoading(false)
    }
  }

  // Called by ScoreEntry when a new score is saved
  // Incrementing this number triggers ScoreList to re-fetch
  function handleScoreAdded() {
    setScoreRefresh(prev => prev + 1)
  }

  async function saveCharityPreference() {
    const { error } = await supabase
      .from('profiles')
      .update({
        charity_id: selectedCharity,
        charity_percent: charityPercent
      })
      .eq('id', user.id)

    if (error) toast.error('Could not save preference')
    else toast.success('Charity preference saved!')
  }

  async function handleSubscribe() {
    if (subscribing) return // Prevent multiple clicks

    setSubscribing(true)
    try {
      // Check if user already has an active subscription
      const { data: existingSub } = await supabase
        .from('subscriptions')
        .select('id')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .single()

      if (existingSub) {
        toast.error('You already have an active subscription')
        return
      }

      // Create a subscription for the user
      const { error } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          plan: 'monthly',
          amount: 9.99,
          status: 'active',
          renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
        })

      if (error) {
        toast.error('Failed to subscribe: ' + error.message)
      } else {
        toast.success('You are subscribed!')
        // Refresh the dashboard data to show the new subscription
        fetchDashboardData()
      }
    } catch (error) {
      console.error('Subscription error', error)
      toast.error('Subscription failed')
    } finally {
      setSubscribing(false)
    }
  }

  if (loading) return <p>Loading dashboard...</p>

  const isActive = subscription?.status === 'active'

  return (
    <div>
      <h1 style={{ marginBottom: '0.25rem' }}>
        Welcome, {profile?.full_name || 'Golfer'}
      </h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Your Golf Charity dashboard
      </p>

      {/* ── SUBSCRIPTION CARD ── */}
      <div style={{
        background: isActive ? '#e8f5e9' : '#fff3e0',
        border: `1px solid ${isActive ? '#a5d6a7' : '#ffcc80'}`,
        borderRadius: '10px', padding: '1.25rem', marginBottom: '2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '1rem'
      }}>
        <div>
          <p style={{ margin: 0, fontWeight: 600, fontSize: '1rem' }}>
            Subscription:{' '}
            <span style={{ color: isActive ? '#2e7d32' : '#e65100' }}>
              {isActive ? 'Active' : 'Inactive'}
            </span>
          </p>
          {subscription ? (
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: '#555' }}>
              Plan: {subscription.plan} · Renews:{' '}
              {subscription.renewal_date
                ? new Date(subscription.renewal_date).toLocaleDateString()
                : 'N/A'}
            </p>
          ) : (
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: '#555' }}>
              No active subscription
            </p>
          )}
        </div>
        {!isActive &&  (
          <button
            onClick={handleSubscribe}
            disabled={subscribing}
            style={{
              background: '#534AB7', color: 'white',
              padding: '0.5rem 1.25rem', borderRadius: '8px',
              border: 'none', fontWeight: 500, fontSize: '0.9rem',
              cursor: subscribing ? 'not-allowed' : 'pointer',
              opacity: subscribing ? 0.7 : 1
            }}
          >
            {subscribing ? 'Subscribing...' : 'Subscribe now'}
          </button>
        )}
      </div>

      {/* ── SCORES SECTION ── */}
      <div style={{
        background: 'white', border: '1px solid #eee',
        borderRadius: '10px', padding: '1.5rem', marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.15rem' }}>
          My scores
        </h2>
        <ScoreEntry onScoreAdded={handleScoreAdded} />
        <ScoreList refresh={scoreRefresh} />
      </div>

      {/* ── CHARITY SECTION ── */}
      <div style={{
        background: 'white', border: '1px solid #eee',
        borderRadius: '10px', padding: '1.5rem'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.15rem' }}>
          My charity
        </h2>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 500 }}>
            Choose a charity
          </label>
          {charities.length === 0 ? (
            <p style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>
              No charities available. Please check your database setup or visit the Charities page for sample data.
            </p>
          ) : (
            <select
              value={selectedCharity}
              onChange={e => setSelectedCharity(e.target.value)}
              style={{
                width: '100%', padding: '0.6rem 0.8rem',
                border: '1px solid #ddd', borderRadius: '8px',
                fontSize: '0.95rem', background: 'white'
              }}
            >
              <option value="">-- Select a charity --</option>
              {charities.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          )}
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 500 }}>
            Contribution: {charityPercent}% of your subscription
          </label>
          <input
            type="range"
            min="10" max="100" step="5"
            value={charityPercent}
            onChange={e => setCharityPercent(Number(e.target.value))}
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888' }}>
            <span>Min 10%</span>
            <span>100%</span>
          </div>
        </div>

        <button
          onClick={saveCharityPreference}
          disabled={!selectedCharity || charities.length === 0}
          style={{
            padding: '0.6rem 1.5rem',
            background: '#534AB7', color: 'white',
            border: 'none', borderRadius: '8px',
            fontSize: '0.95rem', fontWeight: 500,
            cursor: (!selectedCharity || charities.length === 0) ? 'not-allowed' : 'pointer',
            opacity: (!selectedCharity || charities.length === 0) ? 0.6 : 1
          }}
        >
          Save preference
        </button>
      </div>

      {/* ── RECENT DRAWS ── */}
      <div style={{
        background: 'white', border: '1px solid #eee',
        borderRadius: '10px', padding: '1.5rem'
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '1rem'
        }}>
          <h2 style={{ marginTop: 0, marginBottom: 0, fontSize: '1.15rem' }}>
            Recent Draws
          </h2>
         <Link to="/draws"
         style={{
    display: 'inline-block',
    padding: '0.5rem 1.2rem',
    borderRadius: '6px',
    backgroundColor: '#534AB7',
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.85rem',
    fontWeight: 500
  }}
           >View All</Link>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {recentDraws.length === 0 ? (
            <div style={{
              background: '#f8f9fa', borderRadius: '8px',
              padding: '1rem', textAlign: 'center', color: '#666'
            }}>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>
                No draws published yet
              </p>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem' }}>
                Check back after the next draw!
              </p>
            </div>
          ) : (
            recentDraws.map(draw => (
              <div key={draw.id} style={{
                background: '#f8f9fa', borderRadius: '8px',
                padding: '1rem', border: '1px solid #e9ecef'
              }}>
                <h3 style={{
                  margin: '0 0 0.5rem', fontSize: '0.9rem',
                  color: '#534AB7', fontWeight: 600
                }}>
                  {draw.month}
                </h3>
                <div style={{
                  display: 'flex', gap: '4px', marginBottom: '0.5rem',
                  flexWrap: 'wrap'
                }}>
                  {draw.drawn_numbers.slice(0, 3).map(num => (
                    <span key={num} style={{
                      background: '#534AB7', color: 'white',
                      borderRadius: '50%', width: '24px', height: '24px',
                      display: 'inline-flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: '0.7rem',
                      fontWeight: 600
                    }}>
                      {num}
                    </span>
                  ))}
                  {draw.drawn_numbers.length > 3 && (
                    <span style={{
                      color: '#666', fontSize: '0.7rem',
                      alignSelf: 'center'
                    }}>
                      +{draw.drawn_numbers.length - 3} more
                    </span>
                  )}
                </div>
                <p style={{
                  margin: 0, fontSize: '0.8rem', color: '#666'
                }}>
                  Jackpot: £{draw.prize_pool?.five_match?.toFixed(0) || '0'}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}