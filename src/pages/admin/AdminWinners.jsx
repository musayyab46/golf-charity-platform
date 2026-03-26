// import { useState, useEffect } from 'react'
// import { supabase } from '../../lib/supabase'
// import toast from 'react-hot-toast'

// export default function AdminWinners() {
//   const [winners, setWinners] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [filter, setFilter] = useState('all')

//   async function fetchWinners() {
//     const { data, error } = await supabase
//       .from('winners')
//       .select(`
//         *,
//         profiles (full_name),
//         draws (month, drawn_numbers)
//       `)
//       .order('created_at', { ascending: false })

//     if (error) toast.error('Could not load winners')
//     else setWinners(data)
//     setLoading(false)
//   }

//   useEffect(() => {
//     fetchWinners()
//   }, [])

//   async function verifyWinner(id) {
//     const { error } = await supabase
//       .from('winners')
//       .update({ admin_verified: true })
//       .eq('id', id)

//     if (error) toast.error('Could not verify')
//     else {
//       toast.success('Winner verified!')
//       fetchWinners()
//     }
//   }

//   async function markPaid(id) {
//     const { error } = await supabase
//       .from('winners')
//       .update({ payout_status: 'paid' })
//       .eq('id', id)

//     if (error) toast.error('Could not update payout')
//     else {
//       toast.success('Marked as paid!')
//       fetchWinners()
//     }
//   }

//   const filtered = filter === 'all'
//     ? winners
//     : filter === 'pending'
//     ? winners.filter(w => !w.admin_verified)
//     : winners.filter(w => w.payout_status === 'paid')

//   if (loading) return <p>Loading winners...</p>

//   return (
//     <div>
//       <h1 style={{ marginBottom: '0.25rem' }}>Winners</h1>
//       <p style={{ color: '#666', marginBottom: '1.5rem' }}>
//         Verify proof uploads and manage payouts
//       </p>

//       <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
//         {[
//           { key: 'all', label: 'All' },
//           { key: 'pending', label: 'Pending verification' },
//           { key: 'paid', label: 'Paid' }
//         ].map(tab => (
//           <button
//             key={tab.key}
//             onClick={() => setFilter(tab.key)}
//             style={{
//               padding: '0.4rem 1rem',
//               background: filter === tab.key ? '#534AB7' : 'white',
//               color: filter === tab.key ? 'white' : '#555',
//               border: '1px solid #ddd', borderRadius: '20px',
//               cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500
//             }}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {filtered.length === 0 ? (
//         <p style={{ color: '#888', fontStyle: 'italic' }}>No winners found.</p>
//       ) : (
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
//           {filtered.map(winner => (
//             <div key={winner.id} style={{
//               background: 'white', border: '1px solid #eee',
//               borderRadius: '10px', padding: '1.25rem'
//             }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
//                 <strong>{winner.profiles?.full_name || 'Unknown user'}</strong>
//                 <span>{winner.draws?.month || 'Unknown draw'}</span>
//                 <span style={{ color: winner.payout_status === 'paid' ? '#2e7d32' : '#e65100' }}>{winner.payout_status}</span>
//               </div>

//               <div style={{ display: 'flex', gap: '0.5rem' }}>
//                 <button onClick={() => verifyWinner(winner.id)} style={{ padding: '0.5rem', background: '#534AB7', color: 'white', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>Verify</button>
//                 <button onClick={() => markPaid(winner.id)} style={{ padding: '0.5rem', background: '#2e7d32', color: 'white', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>Mark Paid</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

//   async function verifyWinner(id) {
//     const { error } = await supabase
//       .from('winners')
//       .update({ admin_verified: true })
//       .eq('id', id)

//     if (error) toast.error('Could not verify')
//     else { toast.success('Winner verified!'); fetchWinners() }
//   }

//   async function markPaid(id) {
//     const { error } = await supabase
//       .from('winners')
//       .update({ payout_status: 'paid' })
//       .eq('id', id)

//     if (error) toast.error('Could not update payout')
//     else { toast.success('Marked as paid!'); fetchWinners() }
//   }

//   const filtered = filter === 'all'
//     ? winners
//     : filter === 'pending'
//     ? winners.filter(w => !w.admin_verified)
//     : winners.filter(w => w.payout_status === 'paid')

//   if (loading) return <p>Loading winners...</p>

//   return (
//     <div>
//       <h1 style={{ marginBottom: '0.25rem' }}>Winners</h1>
//       <p style={{ color: '#666', marginBottom: '1.5rem' }}>
//         Verify proof uploads and manage payouts
//       </p>

//       {/* Filter tabs */}
//       <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
//         {[
//           { key: 'all', label: 'All' },
//           { key: 'pending', label: 'Pending verification' },
//           { key: 'paid', label: 'Paid' }
//         ].map(tab => (
//           <button
//             key={tab.key}
//             onClick={() => setFilter(tab.key)}
//             style={{
//               padding: '0.4rem 1rem',
//               background: filter === tab.key ? '#534AB7' : 'white',
//               color: filter === tab.key ? 'white' : '#555',
//               border: '1px solid #ddd', borderRadius: '20px',
//               cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500
//             }}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {filtered.length === 0 ? (
//         <p style={{ color: '#888', fontStyle: 'italic' }}>No winners found.</p>
//       ) : (
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
//           {filtered.map(winner => (
//             <div key={winner.id} style={{
//               background: 'white', border: '1px solid #eee',
//               borderRadius: '10px', padding: '1.25rem'
//             }}>
//               <div style={{
//                 display: 'flex', justifyContent: 'space-between',
//                 flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem'
//               }}>
//                 <div>
//                   <p style={{ margin: '0 0 0.25rem', fontWeight: 600 }}>
//                     {winner.profiles?.full_name || 'Unknown user'}
//                   </p>
//                   <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
//                     {winner.match_type}-number match · Draw: {winner.draws?.month}
//                   </p>
//                 </div>
//                 <div style={{ textAlign: 'right' }}>
//                   <p style={{ margin: '0 0 0.25rem', fontWeight: 700, color: '#0F6E56', fontSize: '1.1rem' }}>
//                     £{winner.prize_amount.toFixed(2)}
//                   </p>
//                   <span style={{
//                     background: winner.payout_status === 'paid' ? '#E1F5EE' : '#FFF3E0',
//                     color: winner.payout_status === 'paid' ? '#085041' : '#E65100',
//                     padding: '2px 8px', borderRadius: '10px',
//                     fontSize: '0.78rem', fontWeight: 500
//                   }}>
//                     {winner.payout_status}
//                   </span>
//                 </div>
//               </div>

//               {/* Proof image */}
//               {winner.proof_url ? (
//                 <div style={{ marginBottom: '0.75rem' }}>
//                   <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: '#888' }}>
//                     Proof uploaded
//                   </p>
//                   <a
//                     href={winner.proof_url}
//                     target="_blank"
//                     rel="noreferrer"
//                     style={{ color: '#534AB7', fontSize: '0.875rem' }}
//                     >
//                     View proof screenshot
//                   </a>
//                 </div>
//               ) : (
//                 <p style={{ margin: '0 0 0.75rem', fontSize: '0.85rem', color: '#bbb', fontStyle: 'italic' }}>
//                   No proof uploaded yet
//                 </p>
//               )}

//               {/* Action buttons */}
//               <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
//                 {!winner.admin_verified && (
//                   <button
//                     onClick={() => verifyWinner(winner.id)}
//                     style={{
//                       padding: '0.4rem 1rem',
//                       background: '#534AB7', color: 'white',
//                       border: 'none', borderRadius: '6px',
//                       cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500
//                     }}
//                   >
//                     Verify winner
//                   </button>
//                 )}
//                 {winner.admin_verified && winner.payout_status !== 'paid' && (
//                   <button
//                     onClick={() => markPaid(winner.id)}
//                     style={{
//                       padding: '0.4rem 1rem',
//                       background: '#0F6E56', color: 'white',
//                       border: 'none', borderRadius: '6px',
//                       cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500
//                     }}
//                   >
//                     Mark as paid
//                   </button>
//                 )}
//                 {winner.admin_verified && (
//                   <span style={{
//                     padding: '0.4rem 1rem',
//                     background: '#E1F5EE', color: '#085041',
//                     borderRadius: '6px', fontSize: '0.875rem', fontWeight: 500
//                   }}>
//                     Verified
//                   </span>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

export default function AdminWinners() {
  const [winners, setWinners] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  async function fetchWinners() {
    const { data, error } = await supabase
      .from('winners')
      .select(`
        *,
        profiles (full_name),
        draws (month, drawn_numbers)
      `)
      .order('created_at', { ascending: false })

    if (error) toast.error('Could not load winners')
    else setWinners(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchWinners()
  }, [])

  async function verifyWinner(id) {
    const { error } = await supabase
      .from('winners')
      .update({ admin_verified: true })
      .eq('id', id)

    if (error) toast.error('Could not verify')
    else {
      toast.success('Winner verified!')
      fetchWinners()
    }
  }

  async function markPaid(id) {
    const { error } = await supabase
      .from('winners')
      .update({ payout_status: 'paid' })
      .eq('id', id)

    if (error) toast.error('Could not update payout')
    else {
      toast.success('Marked as paid!')
      fetchWinners()
    }
  }

  const filtered =
    filter === 'all'
      ? winners
      : filter === 'pending'
      ? winners.filter(w => !w.admin_verified)
      : winners.filter(w => w.payout_status === 'paid')

  if (loading) return <p>Loading winners...</p>

  return (
    <div>
      <h1 style={{ marginBottom: '0.25rem' }}>Winners</h1>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        Verify proof uploads and manage payouts
      </p>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {[
          { key: 'all', label: 'All' },
          { key: 'pending', label: 'Pending verification' },
          { key: 'paid', label: 'Paid' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            style={{
              padding: '0.4rem 1rem',
              background: filter === tab.key ? '#534AB7' : 'white',
              color: filter === tab.key ? 'white' : '#555',
              border: '1px solid #ddd',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: '#888', fontStyle: 'italic' }}>
          No winners found.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filtered.map(winner => (
            <div
              key={winner.id}
              style={{
                background: 'white',
                border: '1px solid #eee',
                borderRadius: '10px',
                padding: '1.25rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '0.75rem'
                }}
              >
                <div>
                  <p style={{ margin: '0 0 0.25rem', fontWeight: 600 }}>
                    {winner.profiles?.full_name || 'Unknown user'}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                    {winner.match_type}-number match · Draw: {winner.draws?.month}
                  </p>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <p
                    style={{
                      margin: '0 0 0.25rem',
                      fontWeight: 700,
                      color: '#0F6E56',
                      fontSize: '1.1rem'
                    }}
                  >
                    £{winner.prize_amount.toFixed(2)}
                  </p>

                  <span
                    style={{
                      background:
                        winner.payout_status === 'paid'
                          ? '#E1F5EE'
                          : '#FFF3E0',
                      color:
                        winner.payout_status === 'paid'
                          ? '#085041'
                          : '#E65100',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontSize: '0.78rem',
                      fontWeight: 500
                    }}
                  >
                    {winner.payout_status}
                  </span>
                </div>
              </div>

              {/* Proof */}
              {winner.proof_url ? (
                <div style={{ marginBottom: '0.75rem' }}>
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontSize: '0.8rem',
                      color: '#888'
                    }}
                  >
                    Proof uploaded
                  </p>
                  <a
                    href={winner.proof_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#534AB7', fontSize: '0.875rem' }}
                  >
                    View proof screenshot
                  </a>
                </div>
              ) : (
                <p
                  style={{
                    margin: '0 0 0.75rem',
                    fontSize: '0.85rem',
                    color: '#bbb',
                    fontStyle: 'italic'
                  }}
                >
                  No proof uploaded yet
                </p>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {!winner.admin_verified && (
                  <button
                    onClick={() => verifyWinner(winner.id)}
                    style={{
                      padding: '0.4rem 1rem',
                      background: '#534AB7',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Verify winner
                  </button>
                )}

                {winner.admin_verified &&
                  winner.payout_status !== 'paid' && (
                    <button
                      onClick={() => markPaid(winner.id)}
                      style={{
                        padding: '0.4rem 1rem',
                        background: '#0F6E56',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      Mark as paid
                    </button>
                  )}

                {winner.admin_verified && (
                  <span
                    style={{
                      padding: '0.4rem 1rem',
                      background: '#E1F5EE',
                      color: '#085041',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }}
                  >
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}