// import { useState, useEffect } from 'react'
// import { supabase } from '../../lib/supabase'
// import toast from 'react-hot-toast'

// export default function AdminUsers() {
//   const [users, setUsers] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [search, setSearch] = useState('')

//   async function fetchUsers() {
//     const { data, error } = await supabase
//       .from('profiles')
//       .select(`
//         id, full_name, role, charity_percent, created_at,
//         subscriptions (plan, status, amount, renewal_date)
//       `)
//       .order('created_at', { ascending: false })

//     if (error) toast.error('Could not load users')
//     else setUsers(data)
//     setLoading(false)
//   }

//   useEffect(() => {
//     fetchUsers()
//   }, [])

//   async function toggleRole(userId, currentRole) {
//     const newRole = currentRole === 'admin' ? 'user' : 'admin'
//     const { error } = await supabase
//       .from('profiles')
//       .update({ role: newRole })
//       .eq('id', userId)

//     if (error) toast.error('Could not update role')
//     else {
//       toast.success(`Role changed to ${newRole}`)
//       fetchUsers()
//     }
//   }

//   const filtered = users.filter(u =>
//     u.full_name?.toLowerCase().includes(search.toLowerCase())
//   )

//   if (loading) return <p>Loading users...</p>

//   return (
//     <div>
//       <h1 style={{ marginBottom: '0.25rem' }}>Users</h1>
//       <p style={{ color: '#666', marginBottom: '1.5rem' }}>
//         {users.length} total users
//       </p>

//       <input
//         type="text"
//         placeholder="Search by name..."
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//         style={{
//           padding: '0.6rem 1rem', borderRadius: '8px',
//           border: '1px solid #ddd', fontSize: '0.95rem',
//           width: '100%', maxWidth: '360px',
//           marginBottom: '1.5rem', boxSizing: 'border-box'
//         }}
//       />

//       <div style={{ overflowX: 'auto' }}>
//         <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
//           <thead>
//             <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left', background: '#fafafa' }}>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Name</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Role</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Subscription</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Charity %</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Joined</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map(user => {
//               const sub = user.subscriptions?.[0]
//               return (
//                 <tr key={user.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
//                   <td style={{ padding: '0.75rem', fontWeight: 500 }}>{user.full_name || 'No name'}</td>
//                   <td style={{ padding: '0.75rem' }}>
//                     <span style={{
//                       background: user.role === 'admin' ? '#EEEDFE' : '#f0f0f0',
//                       color: user.role === 'admin' ? '#534AB7' : '#555',
//                       padding: '2px 8px', borderRadius: '10px',
//                       fontSize: '0.78rem', fontWeight: 500
//                     }}>
//                       {user.role}
//                     </span>
//                   </td>
//                   <td style={{ padding: '0.75rem' }}>
//                     {sub ? (`${sub.plan} · ${sub.status}`) : <span style={{ color: '#bbb', fontSize: '0.8rem' }}>None</span>}
//                   </td>
//                   <td style={{ padding: '0.75rem', color: '#555' }}>{user.charity_percent ?? 10}%</td>
//                   <td style={{ padding: '0.75rem', color: '#888' }}>{new Date(user.created_at).toLocaleDateString()}</td>
//                   <td style={{ padding: '0.75rem' }}>
//                     <button
//                       onClick={() => toggleRole(user.id, user.role)}
//                       style={{
//                         padding: '0.3rem 0.75rem',
//                         background: 'transparent',
//                         border: '1px solid #534AB7',
//                         color: '#534AB7', borderRadius: '6px',
//                         cursor: 'pointer', fontSize: '0.8rem'
//                       }}
//                     >
//                       Make {user.role === 'admin' ? 'user' : 'admin'}
//                     </button>
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

//   async function toggleRole(userId, currentRole) {
//     const newRole = currentRole === 'admin' ? 'user' : 'admin'
//     const { error } = await supabase
//       .from('profiles')
//       .update({ role: newRole })
//       .eq('id', userId)

//     if (error) toast.error('Could not update role')
//     else {
//       toast.success(`Role changed to ${newRole}`)
//       fetchUsers()
//     }
//   }

//   const filtered = users.filter(u =>
//     u.full_name?.toLowerCase().includes(search.toLowerCase())
//   )

//   if (loading) return <p>Loading users...</p>

//   return (
//     <div>
//       <h1 style={{ marginBottom: '0.25rem' }}>Users</h1>
//       <p style={{ color: '#666', marginBottom: '1.5rem' }}>
//         {users.length} total users
//       </p>

//       <input
//         type="text"
//         placeholder="Search by name..."
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//         style={{
//           padding: '0.6rem 1rem', borderRadius: '8px',
//           border: '1px solid #ddd', fontSize: '0.95rem',
//           width: '100%', maxWidth: '360px',
//           marginBottom: '1.5rem', boxSizing: 'border-box'
//         }}
//       />

//       <div style={{ overflowX: 'auto' }}>
//         <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
//           <thead>
//             <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left', background: '#fafafa' }}>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Name</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Role</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Subscription</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Charity %</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Joined</th>
//               <th style={{ padding: '0.75rem', color: '#555' }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map(user => {
//               const sub = user.subscriptions?.[0]
//               return (
//                 <tr key={user.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
//                   <td style={{ padding: '0.75rem', fontWeight: 500 }}>
//                     {user.full_name || 'No name'}
//                   </td>
//                   <td style={{ padding: '0.75rem' }}>
//                     <span style={{
//                       background: user.role === 'admin' ? '#EEEDFE' : '#f0f0f0',
//                       color: user.role === 'admin' ? '#534AB7' : '#555',
//                       padding: '2px 8px', borderRadius: '10px',
//                       fontSize: '0.78rem', fontWeight: 500
//                     }}>
//                       {user.role}
//                     </span>
//                   </td>
//                   <td style={{ padding: '0.75rem' }}>
//                     {sub ? (
//                       <span style={{
//                         background: sub.status === 'active' ? '#E1F5EE' : '#FFF3E0',
//                         color: sub.status === 'active' ? '#085041' : '#E65100',
//                         padding: '2px 8px', borderRadius: '10px',
//                         fontSize: '0.78rem', fontWeight: 500
//                       }}>
//                         {sub.plan} · {sub.status}
//                       </span>
//                     ) : (
//                       <span style={{ color: '#bbb', fontSize: '0.8rem' }}>None</span>
//                     )}
//                   </td>
//                   <td style={{ padding: '0.75rem', color: '#555' }}>
//                     {user.charity_percent ?? 10}%
//                   </td>
//                   <td style={{ padding: '0.75rem', color: '#888' }}>
//                     {new Date(user.created_at).toLocaleDateString()}
//                   </td>
//                   <td style={{ padding: '0.75rem' }}>
//                     <button
//                       onClick={() => toggleRole(user.id, user.role)}
//                       style={{
//                         padding: '0.3rem 0.75rem',
//                         background: 'transparent',
//                         border: '1px solid #534AB7',
//                         color: '#534AB7', borderRadius: '6px',
//                         cursor: 'pointer', fontSize: '0.8rem'
//                       }}
//                     >
//                       Make {user.role === 'admin' ? 'user' : 'admin'}
//                     </button>
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  async function fetchUsers() {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        id, full_name, role, charity_percent, created_at,
        subscriptions (plan, status, amount, renewal_date)
      `)
      .order('created_at', { ascending: false })

    if (error) toast.error('Could not load users')
    else setUsers(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  async function toggleRole(userId, currentRole) {
    const newRole = currentRole === 'admin' ? 'user' : 'admin'
    const { error } = await supabase
      .from('profiles')
      .update({ role: newRole })
      .eq('id', userId)

    if (error) toast.error('Could not update role')
    else {
      toast.success(`Role changed to ${newRole}`)
      fetchUsers()
    }
  }

  const filtered = users.filter(u =>
    u.full_name?.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading users...</p>

  return (
    <div>
      <h1 style={{ marginBottom: '0.25rem' }}>Users</h1>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        {users.length} total users
      </p>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          padding: '0.6rem 1rem',
          borderRadius: '8px',
          border: '1px solid #ddd',
          fontSize: '0.95rem',
          width: '100%',
          maxWidth: '360px',
          marginBottom: '1.5rem',
          boxSizing: 'border-box'
        }}
      />

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left', background: '#fafafa' }}>
              <th style={{ padding: '0.75rem', color: '#555' }}>Name</th>
              <th style={{ padding: '0.75rem', color: '#555' }}>Role</th>
              <th style={{ padding: '0.75rem', color: '#555' }}>Subscription</th>
              <th style={{ padding: '0.75rem', color: '#555' }}>Charity %</th>
              <th style={{ padding: '0.75rem', color: '#555' }}>Joined</th>
              <th style={{ padding: '0.75rem', color: '#555' }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(user => {
              const sub = user.subscriptions?.[0]

              return (
                <tr key={user.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 500 }}>
                    {user.full_name || 'No name'}
                  </td>

                  <td style={{ padding: '0.75rem' }}>
                    <span style={{
                      background: user.role === 'admin' ? '#EEEDFE' : '#f0f0f0',
                      color: user.role === 'admin' ? '#534AB7' : '#555',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontSize: '0.78rem',
                      fontWeight: 500
                    }}>
                      {user.role}
                    </span>
                  </td>

                  <td style={{ padding: '0.75rem' }}>
                    {sub ? (
                      <span style={{
                        background: sub.status === 'active' ? '#E1F5EE' : '#FFF3E0',
                        color: sub.status === 'active' ? '#085041' : '#E65100',
                        padding: '2px 8px',
                        borderRadius: '10px',
                        fontSize: '0.78rem',
                        fontWeight: 500
                      }}>
                        {sub.plan} · {sub.status}
                      </span>
                    ) : (
                      <span style={{ color: '#bbb', fontSize: '0.8rem' }}>
                        None
                      </span>
                    )}
                  </td>

                  <td style={{ padding: '0.75rem', color: '#555' }}>
                    {user.charity_percent ?? 10}%
                  </td>

                  <td style={{ padding: '0.75rem', color: '#888' }}>
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>

                  <td style={{ padding: '0.75rem' }}>
                    <button
                      onClick={() => toggleRole(user.id, user.role)}
                      style={{
                        padding: '0.3rem 0.75rem',
                        background: 'transparent',
                        border: '1px solid #534AB7',
                        color: '#534AB7',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                      }}
                    >
                      Make {user.role === 'admin' ? 'user' : 'admin'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}