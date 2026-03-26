import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/useAuth'
import toast from 'react-hot-toast'

export default function Charities() {
  const { user, profile } = useAuth()
  const [charities, setCharities] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  async function fetchCharities() {
    const { data, error } = await supabase
      .from('charities')
      .select('*')
      .order('featured', { ascending: false }) // featured ones appear first
      .order('name', { ascending: true })

    if (error) {
      console.warn('Database error, using fallback data:', error)
      toast.error('Could not load charities from database, showing sample data')
      setCharities(fallbackCharities)
      setFiltered(fallbackCharities)
    } else if (!data || data.length === 0) {
      console.warn('No charities in database, using fallback data')
      toast('No charities found in database, showing sample data')
      setCharities(fallbackCharities)
      setFiltered(fallbackCharities)
    } else {
      setCharities(data)
      setFiltered(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    async function loadCharities() {
      await fetchCharities()
    }
    loadCharities()
  }, [])

  // Filter runs every time search text changes
  useEffect(() => {
    if (!search.trim()) {
      setFiltered(charities)
    } else {
      setFiltered(
        charities.filter(c =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.description?.toLowerCase().includes(search.toLowerCase())
        )
      )
    }
  }, [search, charities])

  // Fallback charity data for when database is empty
  const fallbackCharities = [
    {
      id: 'fallback-1',
      name: 'Cancer Research UK',
      description: 'Leading cancer research charity in the UK, funding groundbreaking research to save lives.',
      featured: true
    },
    {
      id: 'fallback-2',
      name: 'British Heart Foundation',
      description: 'Fighting heart and circulatory diseases through research, education and campaigning.',
      featured: true
    },
    {
      id: 'fallback-3',
      name: 'NSPCC',
      description: 'The UK\'s leading children\'s charity, preventing abuse and helping those affected.',
      featured: true
    },
    {
      id: 'fallback-4',
      name: 'Oxfam',
      description: 'International charity working to end poverty and injustice around the world.',
      featured: false
    },
    {
      id: 'fallback-5',
      name: 'RSPCA',
      description: 'The oldest and largest animal welfare charity in the world.',
      featured: false
    }
  ]

  async function selectCharity(charityId) {
    if (!user) {
      toast.error('Please log in to select a charity')
      return
    }

    // Check if this is a fallback charity
    if (charityId.startsWith('fallback-')) {
      toast.error('This is sample data. Please set up your database to select real charities.')
      return
    }

    const { error } = await supabase
      .from('profiles')
      .update({ charity_id: charityId })
      .eq('id', user.id)

    if (error) {
      toast.error('Could not select charity')
    } else {
      toast.success('Charity selected! Update your contribution % in your dashboard.')
    }
  }

  if (loading) return <p>Loading charities...</p>

  return (
    <div>

      {/* ── PAGE HEADER ── */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.25rem' }}>Charities</h1>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>
          Choose a cause to support with your subscription
        </p>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search charities..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', maxWidth: '420px',
            padding: '0.65rem 1rem',
            border: '1px solid #ddd', borderRadius: '8px',
            fontSize: '0.95rem', boxSizing: 'border-box'
          }}
        />
        <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#888' }}>
          {filtered.length} {filtered.length === 1 ? 'charity' : 'charities'} found
        </p>
      </div>

      {/* ── FEATURED SECTION ── */}
      {!search && charities.some(c => c.featured) && (
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1rem', color: '#534AB7', marginBottom: '1rem' }}>
            Featured charity
          </h2>
          {charities.filter(c => c.featured).map(charity => (
            <FeaturedCard
              key={charity.id}
              charity={charity}
              isSelected={profile?.charity_id === charity.id}
              onSelect={() => selectCharity(charity.id)}
              loggedIn={!!user}
            />
          ))}
        </div>
      )}

      {/* ── ALL CHARITIES GRID ── */}
      <h2 style={{ fontSize: '1rem', color: '#444', marginBottom: '1rem' }}>
        {search ? 'Search results' : 'All charities'}
      </h2>

      {filtered.length === 0 ? (
        <p style={{ color: '#888', fontStyle: 'italic' }}>
          No charities match your search.
        </p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1rem'
        }}>
          {filtered.map(charity => (
            <CharityCard
              key={charity.id}
              charity={charity}
              isSelected={profile?.charity_id === charity.id}
              onSelect={() => selectCharity(charity.id)}
              loggedIn={!!user}
            />
          ))}
        </div>
      )}

    </div>
  )
}

// ── FEATURED CARD (wide banner style) ──
function FeaturedCard({ charity, isSelected, onSelect, loggedIn }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #534AB7 0%, #7B73D4 100%)',
      borderRadius: '12px', padding: '2rem',
      color: 'white', display: 'flex',
      justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: '1rem'
    }}>
      <div>
        <span style={{
          background: 'rgba(255,255,255,0.2)',
          padding: '0.2rem 0.7rem', borderRadius: '20px',
          fontSize: '0.75rem', fontWeight: 500, marginBottom: '0.75rem',
          display: 'inline-block'
        }}>
          Featured
        </span>
        <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.4rem' }}>{charity.name}</h2>
        <p style={{ margin: 0, opacity: 0.85, fontSize: '0.95rem', maxWidth: '500px' }}>
          {charity.description}
        </p>
        {charity.total_received > 0 && (
          <p style={{ margin: '0.75rem 0 0', fontSize: '0.85rem', opacity: 0.75 }}>
            Total raised: £{charity.total_received.toLocaleString()}
          </p>
        )}
      </div>

      <div>
        {isSelected ? (
          <span style={{
            background: 'rgba(255,255,255,0.25)',
            color: 'white', padding: '0.6rem 1.25rem',
            borderRadius: '8px', fontWeight: 500, fontSize: '0.9rem',
            display: 'inline-block'
          }}>
            Your charity
          </span>
        ) : (
          <button
            onClick={onSelect}
            style={{
              background: 'white', color: '#534AB7',
              border: 'none', borderRadius: '8px',
              padding: '0.6rem 1.25rem', fontWeight: 600,
              fontSize: '0.9rem', cursor: loggedIn ? 'pointer' : 'not-allowed',
              opacity: loggedIn ? 1 : 0.7
            }}
          >
            {loggedIn ? 'Support this charity' : 'Login to support'}
          </button>
        )}
      </div>
    </div>
  )
}

// ── REGULAR CHARITY CARD ──
function CharityCard({ charity, isSelected, onSelect, loggedIn }) {
  return (
    <div style={{
      background: 'white',
      border: isSelected ? '2px solid #534AB7' : '1px solid #eee',
      borderRadius: '10px', padding: '1.25rem',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', gap: '1rem',
      transition: 'box-shadow 0.2s',
    }}>
      <div>
        {/* Charity initial avatar */}
        <div style={{
          width: '44px', height: '44px', borderRadius: '10px',
          background: '#EEEDFE', color: '#534AB7',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem'
        }}>
          {charity.name.charAt(0)}
        </div>

        <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}>
          {charity.name}
          {charity.featured && (
            <span style={{
              marginLeft: '0.5rem', fontSize: '0.7rem',
              background: '#EEEDFE', color: '#534AB7',
              padding: '0.15rem 0.5rem', borderRadius: '10px',
              fontWeight: 500, verticalAlign: 'middle'
            }}>
              Featured
            </span>
          )}
        </h3>

        <p style={{ margin: 0, fontSize: '0.875rem', color: '#666', lineHeight: 1.5 }}>
          {charity.description || 'No description available.'}
        </p>

        {charity.total_received > 0 && (
          <p style={{ margin: '0.75rem 0 0', fontSize: '0.8rem', color: '#888' }}>
            Total raised: £{charity.total_received.toLocaleString()}
          </p>
        )}
      </div>

      {/* Select button */}
      {isSelected ? (
        <div style={{
          textAlign: 'center', padding: '0.5rem',
          background: '#EEEDFE', color: '#534AB7',
          borderRadius: '8px', fontSize: '0.875rem', fontWeight: 500
        }}>
          Your current charity
        </div>
      ) : (
        <button
          onClick={onSelect}
          style={{
            width: '100%', padding: '0.55rem',
            background: loggedIn ? '#534AB7' : '#f0f0f0',
            color: loggedIn ? 'white' : '#999',
            border: 'none', borderRadius: '8px',
            fontSize: '0.875rem', fontWeight: 500,
            cursor: loggedIn ? 'pointer' : 'not-allowed'
          }}
        >
          {loggedIn ? 'Select this charity' : 'Login to select'}
        </button>
      )}
    </div>
  )
}