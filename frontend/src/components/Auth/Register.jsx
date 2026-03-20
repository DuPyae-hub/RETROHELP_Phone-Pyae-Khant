import { useState } from 'react'
import api from '../../api'

export default function Register({ onClose, onSuccess }) {
  const [mode, setMode] = useState('patient')

  const [nickname, setNickname] = useState('')
  const [fullName, setFullName] = useState('')
  const [code, setCode] = useState('')
  const [adminCode, setAdminCode] = useState('')
  const [password, setPassword] = useState('')

  const [err, setErr] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)

    try {
      let res
      if (mode === 'patient') {
        res = await api.registerPatient(nickname, password)
      } else if (mode === 'staff') {
        res = await api.registerStaff(fullName, code, password)
      } else {
        res = await api.registerAdmin(nickname, adminCode, password)
      }

      onSuccess({ role: res.role, token: res.token })
    } catch (e2) {
      const payload = e2 ?? {}
      if (payload.errors) setErr(JSON.stringify(payload.errors))
      else if (payload.error) setErr(payload.error)
      else setErr('Register failed.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-charcoal border border-offwhite/10 p-6 shadow-xl">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-offwhite text-lg font-semibold">Register</h3>
          <button onClick={onClose} className="text-offwhite/70 hover:text-offwhite transition text-sm">
            Close
          </button>
        </div>

        {err && <div className="text-subtlered text-sm mb-3">{err}</div>}

        <div className="mb-4 flex gap-2">
          {[
            { id: 'patient', label: 'Patient' },
            { id: 'staff', label: 'Clinic Staff' },
            { id: 'admin', label: 'Admin' },
          ].map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setMode(x.id)}
              className={[
                'flex-1 px-3 py-2 rounded-xl border text-sm transition',
                mode === x.id ? 'bg-offwhite/10 border-offwhite/20 text-offwhite' : 'border-offwhite/10 text-offwhite/80 hover:bg-offwhite/5',
              ].join(' ')}
            >
              {x.label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'patient' && (
            <>
              <input
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Nickname"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
            </>
          )}

          {mode === 'staff' && (
            <>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Clinic verification code"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
            </>
          )}

          {mode === 'admin' && (
            <>
              <input
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Admin nickname"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
              <input
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                placeholder="Admin verification code"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
              />
            </>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-offwhite/10 text-offwhite/90 hover:bg-offwhite/5 transition"
            >
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-subtlered text-offwhite hover:brightness-110 transition">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

