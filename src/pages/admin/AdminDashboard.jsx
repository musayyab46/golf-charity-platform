// import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { supabase } from '../../lib/supabase'

// export default function AdminDashboard() {
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     activeSubscribers: 0,
//     totalDraws: 0,
//     pendingWinners: 0
//   })
//   const [loading, setLoading] = useState(true)

//   async function fetchStats() {
//     const [users, subs, draws, winners] = await Promise.all([
//       supabase.from('profiles').select('id', { count: 'exact', head: true }),
//       supabase.from('subscriptions').select('id', { count: 'exact', head: true }).eq('status', 'active'),
//       supabase.from('draws').select('id', { count: 'exact', head: true }),
//       supabase.from('winners').select('id', { count: 'exact', head: true }).eq('payout_status', 'pending')
//     ])

//     setStats({
//       totalUsers: users.count ?? 0,
//       activeSubscribers: subs.count ?? 0,
//       totalDraws: draws.count ?? 0,
//       pendingWinners: winners.count ?? 0
//     })
//     setLoading(false)
//   }

//   useEffect(() => {
//     async function loadStats() {
//       await fetchStats()
//     }
//     loadStats()
//   }, [])

//   const cards = [
//     { label: 'Total users', value: stats.totalUsers, link: '/admin/users', color: '#534AB7' },
//     { label: 'Active subscribers', value: stats.activeSubscribers, link: '/admin/users', color: '#0F6E56' },
//     { label: 'Total draws', value: stats.totalDraws, link: '/admin/draws', color: '#185FA5' },
//     { label: 'Pending payouts', value: stats.pendingWinners, link: '/admin/winners', color: '#e65100' },
//   ]

//   return (
//     <div>
//       <h1 style={{ marginBottom: '0.25rem' }}>Admin panel</h1>
//       <p style={{ color: '#666', marginBottom: '2rem' }}>Platform overview</p>

//       {loading ? <p>Loading...</p> : (
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '1rem', marginBottom: '2rem'
//         }}>
//           {cards.map(card => (
//             <Link key={card.label} to={card.link} style={{ textDecoration: 'none' }}>
//               <div style={{
//                 background: 'white', border: '1px solid #eee',
//                 borderRadius: '10px', padding: '1.25rem',
//                 borderTop: `3px solid ${card.color}`
//               }}>
//                 <p style={{ margin: '0 0 0.25rem', fontSize: '0.85rem', color: '#666' }}>
//                   {card.label}
//                 </p>
//                 <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: card.color }}>
//                   {card.value}
//                 </p>
//               </div>
//             </Link>
//           ))}
//         </div>
//       )}

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//         gap: '1rem'
//       }}>
//         {[
//           { label: 'Manage users', to: '/admin/users' },
//           { label: 'View draws', to: '/admin/draws' },
//           { label: 'Validate winners', to: '/admin/winners' }
//         ].map(link => (
//           <Link key={link.to} to={link.to} style={{ textDecoration: 'none' }}>
//             <div style={{
//               background: 'white', border: '1px solid #eee', borderRadius: '10px', padding: '1rem',
//               color: '#555', fontWeight: 600
//             }}>
//               {link.label}
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   )
// }

//   const cards = [
//     { label: 'Total users', value: stats.totalUsers, link: '/admin/users', color: '#534AB7' },
//     { label: 'Active subscribers', value: stats.activeSubscribers, link: '/admin/users', color: '#0F6E56' },
//     { label: 'Total draws', value: stats.totalDraws, link: '/admin/draws', color: '#185FA5' },
//     { label: 'Pending payouts', value: stats.pendingWinners, link: '/admin/winners', color: '#e65100' },
//   ]

//   return (
//     <div>
//       <h1 style={{ marginBottom: '0.25rem' }}>Admin panel</h1>
//       <p style={{ color: '#666', marginBottom: '2rem' }}>Platform overview</p>

//       {loading ? <p>Loading...</p> : (
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '1rem', marginBottom: '2rem'
//         }}>
//           {cards.map(card => (
//             <Link key={card.label} to={card.link} style={{ textDecoration: 'none' }}>
//               <div style={{
//                 background: 'white', border: '1px solid #eee',
//                 borderRadius: '10px', padding: '1.25rem',
//                 borderTop: `3px solid ${card.color}`
//               }}>
//                 <p style={{ margin: '0 0 0.25rem', fontSize: '0.85rem', color: '#666' }}>
//                   {card.label}
//                 </p>
//                 <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: card.color }}>
//                   {card.value}
//                 </p>
//               </div>
//             </Link>
//           ))}
//         </div>
//       )}

//       {/* Quick links */}
//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//         gap: '1rem'
//       }}>
//         {[
//           { label: 'Manage draws', desc: 'Run simulations and publish results', link: '/admin/draws' },
//           { label: 'Manage users', desc: 'View all users and subscriptions', link: '/admin/users' },
//           { label: 'Verify winners', desc: 'Approve proofs and mark payouts', link: '/admin/winners' },
//         ].map(item => (
//           <Link key={item.label} to={item.link} style={{ textDecoration: 'none' }}>
//             <div style={{
//               background: 'white', border: '1px solid #eee',
//               borderRadius: '10px', padding: '1.25rem',
//               cursor: 'pointer'
//             }}>
//               <h3 style={{ margin: '0 0 0.4rem', fontSize: '0.95rem', color: '#534AB7' }}>
//                 {item.label}
//               </h3>
//               <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>{item.desc}</p>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeSubscribers: 0,
    totalDraws: 0,
    pendingWinners: 0
  })
  const [loading, setLoading] = useState(true)

  async function fetchStats() {
    const [users, subs, draws, winners] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('subscriptions').select('id', { count: 'exact', head: true }).eq('status', 'active'),
      supabase.from('draws').select('id', { count: 'exact', head: true }),
      supabase.from('winners').select('id', { count: 'exact', head: true }).eq('payout_status', 'pending')
    ])

    setStats({
      totalUsers: users.count ?? 0,
      activeSubscribers: subs.count ?? 0,
      totalDraws: draws.count ?? 0,
      pendingWinners: winners.count ?? 0
    })

    setLoading(false)
  }

  useEffect(() => {
    fetchStats()
  }, [])

  const cards = [
    { label: 'Total users', value: stats.totalUsers, link: '/admin/users', color: '#534AB7' },
    { label: 'Active subscribers', value: stats.activeSubscribers, link: '/admin/users', color: '#0F6E56' },
    { label: 'Total draws', value: stats.totalDraws, link: '/admin/draws', color: '#185FA5' },
    { label: 'Pending payouts', value: stats.pendingWinners, link: '/admin/winners', color: '#e65100' },
  ]

  return (
    <div>
      <h1 style={{ marginBottom: '0.25rem' }}>Admin panel</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>Platform overview</p>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          {cards.map(card => (
            <Link key={card.label} to={card.link} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                border: '1px solid #eee',
                borderRadius: '10px',
                padding: '1.25rem',
                borderTop: `3px solid ${card.color}`
              }}>
                <p style={{ margin: '0 0 0.25rem', fontSize: '0.85rem', color: '#666' }}>
                  {card.label}
                </p>
                <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: card.color }}>
                  {card.value}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Quick links */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem'
      }}>
        {[
          { label: 'Manage draws', desc: 'Run simulations and publish results', link: '/admin/draws' },
          { label: 'Manage users', desc: 'View all users and subscriptions', link: '/admin/users' },
          { label: 'Verify winners', desc: 'Approve proofs and mark payouts', link: '/admin/winners' },
        ].map(item => (
          <Link key={item.label} to={item.link} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'white',
              border: '1px solid #eee',
              borderRadius: '10px',
              padding: '1.25rem',
              cursor: 'pointer'
            }}>
              <h3 style={{ margin: '0 0 0.4rem', fontSize: '0.95rem', color: '#534AB7' }}>
                {item.label}
              </h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                {item.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}