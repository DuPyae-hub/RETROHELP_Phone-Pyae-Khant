import { useEffect, useState } from 'react'
import api from '../../api'
import { useLocale } from '../../i18n'

export default function AdminDashboard() {
  const { t } = useLocale()

  const [centers, setCenters] = useState([])
  const [users, setUsers] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const run = async () => {
      setLoading(true)
      setError(null)
      try {
        const [centersData, usersData, messagesData] = await Promise.all([
          api.getAdminArtCenters().catch(() => []),
          api.getAdminUsers().catch(() => []),
          api.getAdminMessages().catch(() => []),
        ])

        if (cancelled) return
        setCenters(Array.isArray(centersData) ? centersData : [])
        setUsers(Array.isArray(usersData) ? usersData : [])
        setMessages(Array.isArray(messagesData) ? messagesData : [])
      } catch {
        if (cancelled) return
        setError('Failed to load admin dashboard data.')
        setCenters([])
        setUsers([])
        setMessages([])
      }

      if (!cancelled) setLoading(false)
    }

    run()
    return () => {
      cancelled = true
    }
  }, [])

  const toggleVerify = async (id) => {
    const center = centers.find((c) => c.id === id)
    if (!center) return
    const nextValue = !center.is_verified

    await api.verifyArtCenter(id, nextValue)
    setCenters((prev) => prev.map((x) => (x.id === id ? { ...x, is_verified: nextValue } : x)))
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-7 text-charcoal">{t.adminDashboardTitle}</h2>

      <section className="mb-8 bg-white/5 border border-offwhite/10 p-5 rounded-2xl">
        <h3 className="font-medium text-offwhite mb-3">{t.verifyArtCenters}</h3>

        {loading ? (
          <p className="text-sm text-offwhite/70">{t.loading}</p>
        ) : error ? (
          <p className="text-sm text-subtlered">{error}</p>
        ) : (
          <ul className="space-y-3">
            {centers.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-medium text-offwhite truncate">{c.name}</div>
                  <div className="text-sm text-offwhite/70 mt-1">
                    {c.is_verified ? t.verified : t.unverified}
                  </div>
                </div>
                <button
                  onClick={() => toggleVerify(c.id)}
                  className="px-3 py-2 rounded-xl bg-offwhite/10 text-offwhite hover:bg-offwhite/20 transition whitespace-nowrap"
                >
                  {c.is_verified ? t.unverify : t.verify}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white/5 border border-offwhite/10 p-5 rounded-2xl">
        <h3 className="font-medium text-offwhite mb-3">{t.manageUsers}</h3>

        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="text-offwhite/80 text-left">
              <tr>
                <th className="py-2">ID</th>
                <th>Name</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-offwhite/5">
                  <td className="py-3 text-offwhite/80">{u.id}</td>
                  <td>{u.nickname || u.full_name}</td>
                  <td>{u.role?.role_name || 'Unknown'}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-4 text-sm text-offwhite/60">
                    No users.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 bg-white/5 border border-offwhite/10 p-5 rounded-2xl">
        <h3 className="font-medium text-offwhite mb-3">{t.messages}</h3>

        <div className="space-y-3">
          {messages.length === 0 ? (
            <p className="text-sm text-offwhite/60">{t.noMessagesYet}</p>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="p-3 bg-white/5 border border-offwhite/10 rounded-2xl">
                <div className="text-sm text-offwhite/80">
                  From: {m.user?.nickname || m.user?.full_name || 'Unknown'} · Status: {m.status}
                </div>
                <div className="font-medium mt-2 text-offwhite">{m.subject}</div>
                <div className="text-sm text-offwhite/70 mt-1 whitespace-pre-wrap">{m.message}</div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}

