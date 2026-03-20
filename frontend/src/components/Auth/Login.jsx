import { useState } from 'react'
import api from '../../api'

export default function Login({ onClose, onSuccess }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)
    try {
      const res = await api.login(identifier, password)
      onSuccess({ role: res.role, token: res.token })
    } catch (e2) {
      const payload = e2 ?? {}
      if (payload.errors) setErr(JSON.stringify(payload.errors))
      else if (payload.error) setErr(payload.error)
      else setErr('Login failed.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-charcoal border border-offwhite/10 p-6 shadow-xl">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-offwhite text-lg font-semibold">Sign in</h3>
          <button onClick={onClose} className="text-offwhite/70 hover:text-offwhite transition text-sm">
            Close
          </button>
        </div>

        {err && <div className="text-subtlered text-sm mb-3">{err}</div>}

        <form onSubmit={submit} className="space-y-3">
          <input
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Nickname or Full name"
            className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
          />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-offwhite/10 text-offwhite/90 hover:bg-offwhite/5 transition"
            >
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-subtlered text-offwhite hover:brightness-110 transition">
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

